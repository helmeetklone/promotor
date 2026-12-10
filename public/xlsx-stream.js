// xlsx-stream.js — pembaca XLSX bertahap (streaming) untuk file yang terlalu besar buat SheetJS.
// SheetJS membaca seluruh isi sheet jadi 1 string; kalau sheet-nya > ~500 juta karakter (batas string browser)
// hasilnya sheet "kosong" tanpa error. Di sini ZIP di-inflate sepotong-sepotong dan baris <row> diparse satu per satu,
// jadi ukuran sheet tidak dibatasi (hanya memori untuk hasil akhir yang kita tulis ke file).
(function (root) {
  const F = root.fflate || (typeof require !== "undefined" ? require("fflate") : null);
  const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
  const unesc = (s) => (s.indexOf("&") < 0 ? s : s.replace(/&(#x[0-9a-fA-F]+|#\d+|amp|lt|gt|quot|apos);/g, (m, g) => g[0] === "#" ? String.fromCodePoint(g[1] === "x" || g[1] === "X" ? parseInt(g.slice(2), 16) : parseInt(g.slice(1), 10)) : ENT[g]));
  const attr = (s, name) => { const m = s.match(new RegExp("\\b" + name + '="([^"]*)"')); return m ? unesc(m[1]) : null; };
  const colIdx = (ref) => { let n = 0; for (let i = 0; i < ref.length; i++) { const c = ref.charCodeAt(i); if (c < 65 || c > 90) break; n = n * 26 + (c - 64); } return n - 1; };
  const CHUNK = 4 * 1024 * 1024;
  const tick = () => new Promise((r) => setTimeout(r, 0));

  // Jalankan satu putaran baca ZIP; handlers: (name) => null | {data(str, final)} (teks sudah di-decode UTF-8 bertahap)
  async function walkZip(file, pick, onProgress) {
    let fatal = null;
    const uz = new F.Unzip();
    uz.register(F.UnzipInflate);
    uz.onfile = (f) => {
      const h = pick(f.name);
      if (!h) return;
      const dec = new TextDecoder("utf-8");
      f.ondata = (err, chunk, final) => {
        if (err) { fatal = err; return; }
        try { h.data(dec.decode(chunk, { stream: !final }), final); } catch (e) { fatal = e; }
      };
      f.start();
    };
    let off = 0;
    while (off < file.size) {
      const end = Math.min(file.size, off + CHUNK);
      const buf = new Uint8Array(await file.slice(off, end).arrayBuffer());
      uz.push(buf, end >= file.size);
      if (fatal) throw fatal;
      off = end;
      if (onProgress) onProgress(off / file.size);
      await tick();
    }
    if (fatal) throw fatal;
  }

  function isDateFmt(id, code) {
    if ((id >= 14 && id <= 22) || (id >= 27 && id <= 36) || (id >= 45 && id <= 47) || (id >= 50 && id <= 58)) return true;
    if (!code) return false;
    const c = code.replace(/"[^"]*"/g, "").replace(/\[[^\]]*\]/g, "").replace(/\\./g, "");
    return /[dmyhs]/i.test(c) && !/^general$/i.test(c);
  }

  // Ambil nama sheet, shared strings, dan style tanggal. onProgress(0..1)
  async function scan(file, onProgress) {
    let wbXml = "", relXml = "", stylesXml = "";
    const sst = [];
    let sstBuf = "";
    const sheetHead = {};
    await walkZip(file, (name) => {
      if (name === "xl/workbook.xml") return { data: (s) => { wbXml += s; } };
      if (name === "xl/_rels/workbook.xml.rels") return { data: (s) => { relXml += s; } };
      if (name === "xl/styles.xml") return { data: (s) => { stylesXml += s; } };
      if (name === "xl/sharedStrings.xml") return { data: (s, final) => {
        sstBuf += s;
        let i;
        while ((i = sstBuf.indexOf("</si>")) >= 0) {
          const si = sstBuf.slice(0, i);
          sstBuf = sstBuf.slice(i + 5);
          const cleaned = si.replace(/<rPh[\s\S]*?<\/rPh>/g, "");
          let txt = ""; const re = /<t(?:\s[^>]*)?>([\s\S]*?)<\/t>/g; let m;
          while ((m = re.exec(cleaned))) txt += m[1];
          sst.push(unesc(txt));
        }
        if (final) sstBuf = "";
      } };
      if (/^xl\/worksheets\/[^/]+\.xml$/.test(name)) { return { data: (s) => { if (sheetHead[name] == null) sheetHead[name] = ""; if (sheetHead[name].length < 4000) sheetHead[name] += s.slice(0, 4000); } }; }
      return null;
    }, onProgress);
    const rels = {};
    (relXml.match(/<Relationship\b[^>]*>/g) || []).forEach((r) => {
      const id = attr(r, "Id"), t = attr(r, "Target");
      if (id && t) rels[id] = t.startsWith("/") ? t.slice(1) : "xl/" + t.replace(/^\.?\//, "");
    });
    const sheets = (wbXml.match(/<sheet\b[^>]*>/g) || []).map((s) => {
      const rid = attr(s, "r:id");
      const path = rels[rid];
      const head = sheetHead[path] || "";
      const dm = head.match(/<dimension\s+ref="([^"]+)"/);
      return { name: attr(s, "name"), path, dim: dm ? dm[1] : "" };
    }).filter((s) => s.path);
    // style → apakah format tanggal
    const numFmts = {};
    (stylesXml.match(/<numFmt\b[^>]*>/g) || []).forEach((n) => { numFmts[attr(n, "numFmtId")] = attr(n, "formatCode"); });
    const cx = stylesXml.match(/<cellXfs\b[^>]*>([\s\S]*?)<\/cellXfs>/);
    const dateXf = [];
    if (cx) (cx[1].match(/<xf\b[^>]*>/g) || []).forEach((x) => { const id = parseInt(attr(x, "numFmtId") || "0", 10); dateXf.push(isDateFmt(id, numFmts[id])); });
    return { sheets, sst, dateXf };
  }

  function parseRow(rowXml, meta) {
    const out = [];
    const re = /<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g;
    let m;
    while ((m = re.exec(rowXml))) {
      const a = m[1], body = m[2];
      if (body == null) continue;
      const ref = attr(a, "r");
      const t = attr(a, "t");
      let val = null;
      if (t === "inlineStr") {
        let txt = ""; const rt = /<t(?:\s[^>]*)?>([\s\S]*?)<\/t>/g; let x;
        while ((x = rt.exec(body))) txt += x[1];
        val = unesc(txt);
      } else {
        const vm = body.match(/<v>([\s\S]*?)<\/v>/);
        if (!vm) continue;
        const raw = vm[1];
        if (t === "s") val = meta.sst[parseInt(raw, 10)];
        else if (t === "str" || t === "e") val = unesc(raw);
        else if (t === "b") val = raw === "1";
        else {
          val = Number(raw);
          const si = attr(a, "s");
          if (si != null && meta.dateXf[+si] && isFinite(val)) val = new Date(Math.round((val - 25569) * 86400000)).toISOString();
        }
      }
      const ci = ref ? colIdx(ref) : out.length;
      out[ci] = val;
    }
    for (let i = 0; i < out.length; i++) if (out[i] === undefined) out[i] = null;
    return out;
  }

  // Baca sheet-sheet terpilih. targets: { [path]: (rowArray) => void }. Baris kosong dilewati.
  async function readSheets(file, meta, targets, onProgress) {
    await walkZip(file, (name) => {
      const cb = targets[name];
      if (!cb) return null;
      let buf = "";
      return { data: (s, final) => {
        buf += s;
        let pos = 0;
        for (;;) {
          const i = buf.indexOf("<row", pos);
          if (i < 0) break;
          const gt = buf.indexOf(">", i);
          if (gt < 0) break;
          if (buf.charCodeAt(gt - 1) === 47) { pos = gt + 1; continue; }   // <row .../> kosong
          const j = buf.indexOf("</row>", gt);
          if (j < 0) break;
          const r = parseRow(buf.slice(gt + 1, j), meta);
          if (r.length) cb(r);
          pos = j + 6;
        }
        buf = buf.slice(pos);
      } };
    }, onProgress);
  }

  const api = { scan, readSheets };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.XlsxStream = api;
})(typeof window !== "undefined" ? window : globalThis);
