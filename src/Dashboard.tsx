// Dashboard.tsx — v164
//   v164: kotak penjelasan jumlah promotor juga menampilkan jumlah BARIS per jenis & per tipe (sebanding dengan pivot Excel) vs jumlah orang unik.
//   v163: tidak ada perubahan di dashboard — mergertool v17 sekarang menerima banyak file per slot (part hasil "Pecah" digabung).
//   v162: teks alasan jumlah promotor dibuat kalimat penjelasan utuh (hitungan ID unik − tidak dihitung = dihitung).
//   v161: kotak penjelasan "Kenapa jumlah promotor yang terbaca N?" + baris "Isi file → dihitung → tidak dihitung (alasan)" di bawah filter, supaya selisih Total Promotor vs jumlah ID di CSV langsung kelihatan.
//   v160: (1) daftar Cluster tidak lagi hanya yang HURUF BESAR semua — nama cluster asli campuran ("JB-Jakarta", "NS-Medan Dairi") dulu ikut tersaring sehingga cuma BN-NTB/BN-NTT/NS-NAD yang muncul;
//         (2) tanggal Timestamp/Absensi dibaca lebih toleran (kolom cadangan Date In/Creation Date, serial Excel sebagai teks, dd/mm/yyyy) — kalau tanggal tidak terbaca, kunjungan dulu menyatu per promotor (19rb jadi ±1rb) dan masa kerja kosong;
//         (3) Overview kosong sekarang menjelaskan sebabnya (berapa promotor punya GAR/NCA dan masa kerja); masa kerja tetap dihitung (pakai hari ini) bila tanggal rekam tidak terbaca.
//   v159: (tidak ada perubahan di dashboard) mergertool v15 — fix "Page Unresponsive" saat klik Gabungkan & deteksi di data besar (proses gabung bertahap + progres %).
//   v158: (tidak ada perubahan di dashboard) mergertool v14 — fix "Page Unresponsive" saat Download Excel: Excel kini ditulis bertahap (tanpa membekukan halaman), batas baris naik ke 1.048.575.
//   v157: (tidak ada perubahan di dashboard) xlsx-to-json.html v3 — fix download hasil convert gagal di file besar (link dilepas terlalu cepat; kini ada tombol Download per bagian).
//   v156: (tidak ada perubahan di dashboard) xlsx-to-json.html naik ke v2 — file Excel besar (sheet > ±500 juta karakter XML) tidak lagi terbaca "kosong": dibaca bertahap (public/xlsx-stream.js) lalu dipecah otomatis.
//   v155: Tanya Data bisa sampai level nama & detail promotor — cari nama (toleran salah ketik/beda spasi), kartu detail (profil, peringkat, anomali per jenis & per hari), bandingkan 2 promotor, daftar nama per filter, dan pertanyaan lanjutan seperti "siapa namanya?".
//   v154: (tidak ada perubahan di dashboard) mergertool.html naik ke v13 — fix Out of Memory saat Download CSV di data besar (CSV ditulis bertahap).
// Dashboard.tsx — v153
//   v153: Tanya Data belajar sendiri tanpa tombol Ya/Kurang: perpustakaan nama wilayah (ID/EN/singkatan/salah ketik, mis. "north sumatera", "sumatra utara"),
//         pembetulan salah ketik kata kunci ("anomaly", "tertingi"), mencatat padanan kata dari kalimat yang diulang, dan menyimpan pola pertanyaan
//         yang berhasil (tanpa nama promotor) ke penyimpanan bersama. Koreksi tetap bisa dengan mengetik "bukan itu".
// Dashboard.tsx — v152
//   v152: Tanya Data tidak lagi diam-diam menjawab untuk seluruh nasional saat nama wilayah tak dikenali: padanan bawaan (north sumatra, sumatera utara/selatan,
//         jawa barat/tengah/timur, nusra, dst.), kata ambigu seperti "sumatra"/"java" dan ejaan mirip → ditawari pilihan (dan pilihan diingat). Cerita memakai lingkup region/cluster yang ditanya.
// Dashboard.tsx — v151
//   v151: Tanya Data menambah ringkasan bercerita (📖 storytelling singkat) di tiap jawaban berbentuk peringkat/ringkasan/tren/komposisi;
//         minta "ceritakan / pakai storytelling / jelaskan dengan narasi" untuk versi lebih panjang dari jawaban terakhir. Kode: src/askStory.ts.
// Dashboard.tsx — v150
//   v150: api/learn.js disesuaikan dengan Blob store privat + autentikasi baru (BLOB_STORE_ID/OIDC): akses "private", baca lewat get(), tanpa wajib BLOB_READ_WRITE_TOKEN.
// Dashboard.tsx — v149
//   v149: hasil belajar Tanya Data disimpan di VERCEL (api/learn.js → Vercel Blob), dipakai semua pengguna dan tidak hilang saat browser ditutup.
//         Butuh Blob store yang dihubungkan ke project di Vercel; tanpa itu otomatis jatuh ke penyimpanan browser. (src/askKnowledge.json = isi awal opsional.)
// Dashboard.tsx — v148
//   v148: Tanya Data bisa "belajar" (lokal, tanpa AI): tombol 👍/👎 per jawaban, ketik "bukan itu/beda donk" → ditawari arti lain & pilihan diingat
//         (mis. "medan"=region NORTHERN SUMATRA); menebak maksud dari pertanyaan yang pernah dinilai tepat; daftar "Dipelajari" bisa dihapus.
//         "region <nama cluster>" kini dibaca sebagai region induknya; "kenapa banyak anomali …" dijawab dengan rincian jenis + % beranomali.
// Dashboard.tsx — v147
//   v147: Overview selebar header (tidak lagi menyempit di tengah) dan semua teks kecil (text-[Npx]) diganti satuan rem agar ikut skala di layar besar.
// Dashboard.tsx — v146
//   v146: layout responsif untuk layar besar/zoom-out (mis. 2560x1600): ukuran dasar huruf (rem) naik otomatis di atas 1440px, lebar konten
//         maks 88rem (dulu 72rem tetap), panel Tanya Data ikut skala. Di layar <=1440px tampilan tidak berubah.
// Dashboard.tsx — v145
//   v145: Tanya Data — tombol juga muncul di baris Overview/Detail (kanan atas), selain tombol melayang di pojok kanan bawah (kini lewat portal).
// Dashboard.tsx — v144
//   v144: Tanya Data — pertanyaan "bikin chart/ppt bisa ngga?" dijawab (kemampuan + contoh yang bisa diklik), tidak lagi "belum paham".
// Dashboard.tsx — v143
//   v143: Tanya Data — permintaan PPT lebih longgar dibaca ("buatin ppt", "bisa bikin ppt gak?", "ppt dari data ini"); kalau topik tidak dikenali,
//         tetap dibuatkan PPT ringkasan umum (tidak lagi berhenti dengan pesan "belum bisa").
// Dashboard.tsx — v142
//   v142: Tanya Data — SEMUA jenis grafik (batang, kolom, bertumpuk, garis, area, pie, donut, radar, scatter), dipilih lewat kata di
//         pertanyaan atau dropdown; ikut ke PPT sebagai grafik asli PowerPoint. Tambah tren per hari (garis) & komposisi anomali per jenis (pie).
// Dashboard.tsx — v141
//   v141: Tanya Data — grafik di chat + pembuat PPT sesuai permintaan ("buat ppt status achieve per region") atau dari jawaban
//         yang dikumpulkan ("+ PPT"). Kode PPT: src/askPpt.ts.
// Dashboard.tsx — v140
//   v140: Tanya Data — status & proyeksi "achieve target" per region/cluster/nasional; periode berjalan dibaca dari tanggal di data yang di-upload.
// Dashboard.tsx — v139
//   v139: tombol "Tanya Data" (pojok kanan bawah) — chat tanya-jawab tanpa AI/API key. Pertanyaan bahasa Indonesia
//         ("region & cluster mana GAR tertinggi?", "berapa region masuk top 3 anomali?", "berapa promotor belum capai target?")
//         dijawab lokal dari data yang sedang tampil (ikut filter Region/Cluster/Status). Kode: src/askEngine.ts (mesin) + src/AskBot.tsx (UI).
//         (Catatan: commit v140–v142 di GitHub awalnya masih berlabel "v139" karena nomor lupa dinaikkan; isinya = changelog v140–v142 di atas.)
// Dashboard.tsx — v138
//   v138: tab baru "Overview" (default) vs "Detail" — ringkasan buat presentasi: kartu KPI (NCA vs target, % promotor capai target,
//         % anomali), NCA per Region (bar), Top 5 promotor (klik → detail). Tab "Detail" = tampilan lengkap lama.
// (v137 di bawah)
//   v137: tipe promotor (In Store / Out Store) tampil di popup Top 3, di daftar Top 3 (badge), dan di tabel Cek Data.
// (v136 di bawah)
//   v136: baris "Cek data" di popup bisa diklik → tampil rincian temuan (angka, rumus, selisih, saran).
// (v135 di bawah)
//   v135: (1) tanggal di semua tabel detail jadi "1 Sep 2026" (WIB, tanpa jam/Z); (2) panel baru "Cek Kualitas
//        Data GAR & NCA" — dashboard cek sendiri rumus NCA = Fresh IMEI + Good SRC & GAR = NCA + Bad SRC +
//        Unidentified IMEI (terbukti 100% di file asli), angka >= 10x target, dan NIK ganda di file GAR; hasil
//        juga muncul sebagai baris "Cek data" di popup Top 3.
// Dashboard.tsx — v134
//   v134: popup detail Top 3 sekarang punya panel ringkasan di atas tabel (GAR, NCA vs target, Good/Bad SRC,
//        Unidentified IMEI, masa kerja, hari aktif, tipe outlet, wilayah) + catatan kalau NIK punya >1 baris di file GAR.
// Dashboard.tsx — v133
//   v133: halaman Upload sekarang nampilin DAFTAR file yang terupload (nama + jumlah baris) dengan tombol ✕
//        buat hapus per file, "Hapus semua", dan label "kemungkinan dobel" kalau nama & jumlah baris sama.
// Dashboard.tsx — v132
//   v132: nama di Top 3 (Capaian NCA vs Target & Aktivitas vs GAR) bisa diklik → popup riwayat aktivitas
//        promotor itu (tanggal, sumber Absensi/Timestamp, outlet, tipe outlet, aktivitas, catatan anomali).
// Dashboard.tsx — v131
//   v131: fix angka >= 1.000 salah baca (CSV mergertool lama nulis "1.008" format Indonesia, dashboard
//        baca jadi 1,008) — bikin promotor GAR 1.008/150 nyasar ke "GAR Rendah" & hilang dari Top 3 GAR tertinggi.
//        Sekarang metrik GAR/NCA/SRC/Pencapaian dibaca pakai toCount() (titik 3-digit = pemisah ribuan).
// Dashboard.tsx — v130
//   v130: Tipe Outlet (Player / Non Player, dari kolom "Outlet Player" hasil mergertool v9) muncul
//        di kolom detail Timestamp & Absensi + badge di Top 3 NCA/GAR. Out Store dikosongin (nggak pakai OM).
// Dashboard.tsx — v129
//   v129: tambah Top 3 NAMA promotor di tiap kotak "Capaian NCA vs Target" & "Aktivitas Lapangan vs GAR"
//        (kotak hasil bagus = capaian tertinggi; kotak hasil kurang = paling jauh di bawah target).
// Dashboard.tsx — v128
//   v128: Out Store (SDS/DS) nggak pakai OM/koordinat toko lagi (kerjanya keliling) —
//        cek jarak-ke-toko & "GPS Toko N/A" dimatikan buat Out Store, kartu/baris GPS Toko N/A
//        Out Store disembunyiin. Pencapaian vs target open booth: nunggu sumber datanya.
// Dashboard.tsx — v127
// Changelog:
//   v127: fix extractPencapaianFields() — ncaGAR/ncaNCA/ncaGoodSRC/ncaBadSRC/ncaUnidentified
//        dulu CUMA baca field "..._NCA" (dari file NCA 3-baris-header). Kalau user cuma upload
//        file GAR (slot Tagging, format flat) tanpa file NCA terpisah, field itu selalu null,
//        jadi section "Capaian NCA vs Target" & "Aktivitas Lapangan vs GAR" gak pernah muncul
//        walau data GAR-nya udah ada di merge. Sekarang ada fallback: field "_NCA" diutamakan
//        kalau ada, kalau enggak baru pakai field flat "..._TAGGING" dari file GAR.
//   v1: upload SGS/SDS + SPG/DS (raw dashboard, 2 upload boxes)
//   v2: single upload (hasil Data Merger), split otomatis by Record_Type
//   v3: klik detail (angka/chart/leaderboard), Key Insights, layout row-aligned
//   v4: modal detail dipaginasi (10/halaman) + filter, biar buka detail lebih cepat
//   v5: disederhanakan jadi 3 signal (GPS, Status employment, Durasi kerja) sesuai keterbatasan data lapangan;
//       Timestamp (check-in 3x/hari, no checkout) tidak lagi cek durasi/kelengkapan kunjungan
//   v6: tambah dukungan upload .ndjson (konsisten dengan opsi NDJSON di xlsx-to-json.html)
//   v7: scope anomali cuma utk In Store Promotor & Out Store Promotor (role lain di-exclude)
//   v8: aturan HARPA buat Timestamp — grouping per Employee+Tanggal:
//       (1) min 3 absen di 3 zona waktu berbeda (Pagi/Siang/Sore/Malam1/Malam2)
//       (2) 3+ absen tapi nyangkut di zona yang sama = tetap gak comply
//       (3) GPS identik antar check-in di hari yang sama = flag
//       (classifyPromotorType juga dibenerin di v8 — hyphen "In-Store Promotor" gak kedetek sebelumnya)
//   v9: GPS identik sekarang exact match, gak dibulatin 6 desimal lagi
//   v10: tambah info "jumlah karyawan unik" + "rentang tanggal" per dataset di Overview,
//        buat cross-check kenapa total Timestamp vs Absensi bisa beda
//   v11: tema TERANG (dari dark mode) — semua warna Tailwind & chart diganti kontras di background putih;
//        tambah stat "Absen Comply (>=3x)" / "Absen Not Comply (<3x)" di Overview;
//        info cakupan karyawan/tanggal dirapiin jadi kotak, bukan teks kecil doang
//   v12: (1) subtitle "X orang" di stat card GPS Identik; (2) kartu Gap Timestamp vs Absensi
//        (karyawan yang cuma ada di salah satu dataset); (3) grid cakupan jadi 3 kolom
//   v13: tombol export ke .xlsx di semua card (stat card, chart, leaderboard, tabel detail,
//        dan modal detail) — berlaku di Timestamp maupun Absensi karena komponennya di-share
//   v14: kolom koordinat mentah (lat, lon) ditambahin ke tabel/export Timestamp biar bisa dicek
//        manual; (0,0) sekarang dianggap GPS kosong/gagal-capture, bukan lokasi identik valid
//   v15: BUG FIX PENTING — toNum() salah parse format desimal-koma Indonesia ("112,64118"),
//        parseFloat berhenti di koma dan kepotong jadi "112" doang. Ini penyebab banyak GPS
//        di Timestamp keliatan "identik" padahal aslinya beda-beda. Fix yang sama juga
//        diterapkan ke toNum() di mergertool.html (buat parsing lat/lon Outlet Master).
//   v16: kolom Koordinat Check-in/Check-out + Jarak In-Out (m) ditambahin ke tabel/export
//        Absensi (biar kelihatan angkanya, bukan cuma label "GPS Jauh"); (0,0) juga sekarang
//        dianggap GPS kosong di Absensi (konsisten sama fix di Timestamp)
//   v17: BUG FIX PENTING #2 — GPS sekarang beneran dibandingin ke lokasi TOKO (Outlet
//        Latitude/Longitude dari mergertool v2 OM+Outlet Master), bukan cuma check-in vs
//        check-out satu sama lain lagi. Fallback ke in-vs-out kalau data outlet nggak ada.
//        Berlaku utk Absensi (GPS Jauh dari Toko) dan Timestamp (kartu baru).
//   v18: (1) jarak dalam meter ditampilin langsung di teks flag "GPS Jauh dari Toko (Xm)";
//        (2) kalau data Outlet nggak ada sama sekali, dilabelin jelas "No Outlet Data" —
//        bukan diklaim "GPS Jauh" berdasar in-vs-out fallback yang nggak valid dibandingin toko
//   v19: label dipendekin jadi "GPS Toko N/A" (dari "No Outlet Data") — biar nggak disalahartikan
//        seolah outlet/ID-nya nggak ada, padahal cuma koordinat toko-nya yang belum ketemu
//   v20: BUG FIX — kartu "GPS Bermasalah" Absensi kemarin gabungin 3 hal beda jadi 1 angka
//        (GPS jauh + GPS kosong + GPS Toko N/A), bikin kelihatan bengkak. Sekarang dipecah
//        jadi 3 kartu terpisah. Timestamp juga ditambahin kartu "GPS Toko N/A" biar konsisten.
//   v21: rename istilah + ganti metrik jadi lebih actionable:
//        - "#Absensi <3x/hari" (dulu "Zona Kurang dari 3") — tetap hit-count
//        - GPS Identik sekarang pakai satuan "Hits", subtitle "X Promotor"
//        - "GPS Tidak Ada" dihapus dari tampilan (bikin bingung, nol terus)
//        - "#Promotor Non-Active", "#Promotor GPS Jauh dari Toko" — sekarang hitung ORANG unik,
//          bukan jumlah baris/hit
//        - "#Toko GPS N/A" — sekarang hitung TOKO unik (dari Outlet Code), bukan jumlah baris
//        - BUG FIX: farFromStore kelupaan gak ke-simpen di object shift Absensi, jadi hitungan
//          unique-nya sebelumnya selalu 0 — udah dibenerin & ditest
//   v22: (1) FIX FAIRNESS — status Non-Active sekarang cuma di-flag kalau tanggal absen
//        TERBUKTI setelah End Date (resign) di HR/DOP; status non-Active tanpa End Date buat
//        dibandingin TIDAK lagi di-flag (dulu keliru diframe sebagai "sistem jebol" — itu
//        cuma snapshot HR hari ini, bukan bukti pelanggaran). Kolom "End Date (Resign)"
//        ditambahin ke tabel/export biar bisa diverifikasi manual.
//        (2) Setiap file export sekarang selalu bawa sheet "Metodologi" — dokumentasi
//        lengkap cara hitung semua kategori anomali, biar logic-nya portable & auditable
//        tanpa perlu buka dashboard lagi.
//   v23: kejelasan unit — beberapa kartu udah jadi "jumlah orang/toko unik" (v21) sementara
//        Overview Total & Key Insights masih "jumlah aktivitas/hari-kerja", bikin campur aduk.
//        Fix: label "Total Anomali Promotor" -> "Total Aktivitas Anomali" (lebih akurat, itu
//        bukan hitungan orang); Key Insights dikasih catatan unit eksplisit + 1 insight baru
//        yang nge-bridge ke angka jumlah-orang/toko biar nggak keliatan dua angka yang beda dunia.
//   v24: (1) fix tanggal mentah (ISO timestamp) di Key Insights, sekarang diformat rapi lewat
//        formatDateShort(); (2) layout — header Overview Total jadi grid 3 kolom eksplisit;
//        grid stat card Absensi diganti dari 3 kolom ke 2 kolom biar label kayak
//        "#Promotor GPS Jauh dari Toko" nggak kepotong lagi
//   v25: hapus insight "Tanggal terparah" (Timestamp & Absensi) dari Key Insights
//   v26: "Role dengan anomali terbanyak" di Key Insights sekarang hitung PROMOTOR unik,
//        bukan jumlah aktivitas/hit — konsisten sama kartu-kartu di bawahnya yang udah
//        people-based
//   v27: header Overview Total dirombak sesuai sketsa — angka utama sekarang "Total Promotor"
//        (headcount SEMUA promotor di data, BUKAN hitungan anomali), disusun vertikal:
//        Total Promotor besar di atas, di bawahnya dipecah Promotor di Timestamp / Promotor
//        di Absensi (juga headcount, bukan anomali). Ini bagian (a) dari revisi layout — bagian
//        Type Promotor & Compliance per tipe menyusul.
//   v28: layout Overview Total jadi 2 kolom bersisian (dipisah garis vertikal) sesuai sketsa:
//        KIRI = Total Promotor + split Timestamp/Absensi; KANAN = Type Promotor (In/Out Store)
//        + Compliance absen Timestamp. Cakupan/Gap tetap di bawah, full-width, 3 kolom.
//   v29: tambah angka TOTAL berukuran sama kayak "Total Promotor" di atas breakdown Type
//        Promotor (In+Out Store) dan Compliance (Comply+Not Comply), biar formatnya konsisten
//        di kedua kolom.
//   v30: (1) 3 kartu Cakupan/Gap dipindah dari full-width bawah ke bawah "Total Promotor"
//        (kolom kiri), bahasanya diformalkan + tanggal diformat rapi (bukan ISO mentah);
//        (2) Type Promotor sekarang hitung PROMOTOR unik (dedup employee_id), bukan jumlah
//        aktivitas; (3) urutan angka-besar-dulu-baru-label disamain di kedua kolom biar
//        sejajar sama "Total Promotor".
//   v31: fix konsistensi angka — (1) In Store + Out Store sekarang hitung SEMUA promotor per
//        tipe (bukan cuma yang ke-flag), jadi totalnya PERSIS sama dengan "Total Promotor"
//        (di-test: 3.813 = In Store + Out Store); (2) label "Total Promotor Ter-flag" jadi
//        "Total Promotor" biasa; (3) angka besar "38.650 hari-kerja" di section Compliance
//        dihapus (beda satuan, bikin bingung), dipindah jadi catatan kecil di bawah
//        "Promotor di Timestamp" (kolom kiri) — nambah field `all` di processAbsensi juga.
//   v32: swap nilai "Promotor di Timestamp"/"Promotor di Absensi" atas permintaan eksplisit
//        user — labelnya tetap sama, tapi angka yang ditampilkan ditukar posisinya.
import React, { useState, useMemo, useCallback, useRef, useEffect } from "react";
import Papa from "papaparse";
import pptxgen from "pptxgenjs";

// Logo XLSMART (PNG base64) — dipakai di export PPT biar konsisten sama identitas
// brand kantor. 2 versi: transparan (buat di atas slide gelap navy) dan solid-putih
// (buat di atas slide terang) — transparan doang kadang keliatan aneh kalau di-scale
// kecil di beberapa renderer, jadi versi putih lebih aman buat mayoritas slide.
const XLSMART_LOGO_TRANSPARENT_B64 = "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";
const XLSMART_LOGO_WHITE_B64 = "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";
import * as XLSX from "xlsx";
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend, LabelList
} from "recharts";
import {
  Upload, MapPin, Clock, FileWarning, AlertTriangle, ArrowLeft,
  ChevronDown, ChevronUp, Trophy, ArrowRight, CheckCircle2, X, Lightbulb, Download
} from "lucide-react";
import AskBot from "./AskBot";

// ───────────────────────── helpers ─────────────────────────

const normalizeJsonRows = (parsed) => {
  if (Array.isArray(parsed)) return parsed;
  if (parsed && typeof parsed === "object") {
    const arrayProp = Object.values(parsed).find((v) => Array.isArray(v));
    if (arrayProp) return arrayProp;
  }
  throw new Error("Format JSON tidak dikenali — harus berupa array of objects.");
};

const parseAnyFile = (file) =>
  new Promise((resolve, reject) => {
    const name = file.name.toLowerCase();
    if (name.endsWith(".csv")) {
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        delimitersToGuess: [",", ";", "\t", "|"],
        transformHeader: (h) => String(h || "").replace(/^\uFEFF/, "").trim(),
        complete: (res) => resolve(res.data),
        error: reject,
      });
    } else if (name.endsWith(".json")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const parsed = JSON.parse(String(e.target.result));
          resolve(normalizeJsonRows(parsed));
        } catch (err) { reject(err); }
      };
      reader.onerror = reject;
      reader.readAsText(file);
    } else if (name.endsWith(".ndjson")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const lines = String(e.target.result).split("\n").map((l) => l.trim()).filter(Boolean);
          resolve(lines.map((l) => JSON.parse(l)));
        } catch (err) { reject(err); }
      };
      reader.onerror = reject;
      reader.readAsText(file);
    } else {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const wb = XLSX.read(e.target.result, { type: "array" });
          const ws = wb.Sheets[wb.SheetNames[0]];
          resolve(XLSX.utils.sheet_to_json(ws, { defval: "" }));
        } catch (err) { reject(err); }
      };
      reader.onerror = reject;
      reader.readAsArrayBuffer(file);
    }
  });

const toRad = (d) => (d * Math.PI) / 180;
const haversineMeters = (a, b) => {
  if (!a || !b) return null;
  const R = 6371000;
  const dLat = toRad(b.lat - a.lat);
  const dLon = toRad(b.lon - a.lon);
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s));
};

const toNum = (v) => {
  if (v === null || v === undefined || v === "") return null;
  if (typeof v === "number") return Number.isNaN(v) ? null : v;
  let s = String(v).trim();
  // Handle Indonesian/European decimal-comma format (e.g. "112,64118",
  // "-7,2478937") — parseFloat alone stops at the comma and silently
  // truncates to the integer part, which is what caused GPS coordinates to
  // collapse to near-identical truncated values after merging.
  if (/^-?\d+,\d+$/.test(s)) {
    s = s.replace(",", ".");
  }
  const n = parseFloat(s);
  return Number.isNaN(n) ? null : n;
};

const classifyPromotorType = (roleStr) => {
  // normalize hyphens/underscores to spaces first — real HR data uses
  // "In-Store Promotor" (with a hyphen), which "in store".includes() alone
  // would never match.
  const r = String(roleStr || "").trim().toLowerCase().replace(/[-_]/g, " ").replace(/\s+/g, " ");
  if (!r || r === "-") return "Lainnya";
  if (r.includes("in store") || r.includes("sgs") || r.includes("spg")) return "In Store Promotor";
  if (r.includes("out store") || r.includes("sds") || r === "ds") return "Out Store Promotor";
  return "Lainnya";
};

const topNWithRole = (rows, keyFn, roleFn, n, regionFn, clusterFn) => {
  const map = new Map();
  rows.forEach((r) => {
    const k = keyFn(r);
    if (!map.has(k)) map.set(k, { count: 0, role: roleFn(r), region: regionFn ? regionFn(r) : undefined, cluster: clusterFn ? clusterFn(r) : undefined });
    map.get(k).count++;
  });
  return [...map.entries()]
    .map(([name, v]) => ({ name, role: v.role, region: v.region, cluster: v.cluster, count: v.count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, n);
};

const splitByRecordType = (rows) => {
  const absensi = [];
  const timestamp = [];
  rows.forEach((r) => {
    const rt = String(r["Record_Type"] ?? r["record_type"] ?? "").trim().toLowerCase();
    if (rt === "absensi") absensi.push(r);
    else if (rt === "timestamp") timestamp.push(r);
  });
  return { absensi, timestamp };
};

// Exports rows to a downloaded .xlsx file. If `columns` is given (the same
// column-spec objects used by the on-screen tables), the exported sheet
// mirrors exactly what's shown on screen (using each column's render() where
// present); otherwise the raw row objects are exported as-is.
// Full calculation methodology, embedded as a second sheet in every export
// so the logic travels WITH the data — auditable without needing the
// dashboard open. Kept as one comprehensive document (rather than picking
// a subset per button) so nothing is ever missing from an export by
// accident.
const METHODOLOGY_LINES = [
  ["METODOLOGI PERHITUNGAN ANOMALI PROMOTOR"],
  [`Diexport: ${new Date().toLocaleString("id-ID")}`],
  [""],
  ["Catatan penting: dashboard ini titik AWAL investigasi, bukan bukti final. Kroscek manual"],
  ["dianjurkan sebelum dipakai untuk keputusan apapun ke karyawan."],
  [""],
  ["1. #ABSENSI <3x/HARI (Timestamp)"],
  ["   Dihitung per kombinasi Karyawan + Tanggal (bukan per baris check-in mentah)."],
  ["   Tiap check-in dikelompokkan ke 1 zona waktu berdasar jam Start Time:"],
  ["   Pagi (07-10), Siang (11-14), Sore (15-18), Malam 1 (19-22), Malam 2 (23-00)."],
  ["   Comply jika jumlah ZONA BERBEDA yang tercapai dalam 1 hari >= 3."],
  ["   Check-in berulang di zona yang sama TIDAK menambah hitungan zona."],
  ["   Comply/Not Comply butuh 3 zona BERTURUT-TURUT tanpa lompat (bukan sekadar 3 zona beda)."],
  ["   Jarak GPS tidak menjadi parameter perhitungan."],
  [""],
  ["2. GPS IDENTIK (Timestamp)"],
  ["   Dalam 1 hari yang sama, dicek apakah ada 2+ check-in dengan koordinat lat/lon yang"],
  ["   PERSIS SAMA (exact match, bukan dibulatkan). (0,0) dianggap GPS kosong, bukan lokasi valid."],
  [""],
  ["3. GPS JAUH DARI TOKO (Timestamp & Absensi)"],
  ["   Jarak dihitung pakai formula Haversine (jarak permukaan bumi dari lat/lon)."],
  ["   Absensi: dibandingkan GPS Check-in DAN Check-out vs koordinat Outlet (toko)."],
  ["   Timestamp: tiap check-in di hari itu dibandingkan vs koordinat Outlet."],
  ["   Kalau jarak > threshold GPS (m) yang diset di panel kontrol -> di-flag."],
  ["   Koordinat Outlet didapat dari: Employee -> Sales Code -> file OM -> Outlet Code ->"],
  ["   file Outlet Master -> Latitude/Longitude toko (di-generate lewat mergertool)."],
  [""],
  ["4. GPS TOKO N/A (Timestamp & Absensi)"],
  ["   Muncul kalau rantai pencarian di atas GAGAL (Sales Code tidak ketemu di OM, atau Outlet"],
  ["   Code tidak ketemu koordinatnya di Outlet Master) -- BUKAN klaim GPS jauh, murni data"],
  ["   belum lengkap. Dihitung sebagai jumlah TOKO unik (Outlet Code) yang kekurangan data,"],
  ["   bukan jumlah baris/kejadian."],
  [""],
  ["5. #PROMOTOR NON-ACTIVE (Timestamp & Absensi)"],
  ["   HANYA di-flag kalau tanggal record (absen/check-in) TERBUKTI setelah tanggal End Date"],
  ["   (tanggal resign) di data HR/DOP. Status \"non-Active\" hari ini SAJA (tanpa End Date yang"],
  ["   bisa dibandingkan) TIDAK di-flag -- itu cuma snapshot HR hari export, bukan bukti"],
  ["   pelanggaran. Dihitung sebagai jumlah PROMOTOR unik, bukan jumlah baris."],
  [""],
  ["6. DURASI BERMASALAH (Absensi)"],
  ["   Shift kerja (Time Duration) lebih pendek dari threshold \"Pendek <\" ATAU lebih panjang"],
  ["   dari threshold \"Panjang >\", ATAU tidak ada jam Clock-out sama sekali."],
  [""],
  ["Kunci join antar file (di mergertool): Employee ID (Employee No/Employee Number)."],
  ["Kunci join ke data Outlet: Sales Code (Employee) -> OM -> Outlet Code -> Outlet Master."],
];

function exportRowsToXlsx(rows, filename, columns) {
  if (!rows || rows.length === 0) return;
  const data = columns
    ? rows.map((r) => {
        const out = {};
        columns.forEach((c) => { out[c.label] = c.render ? c.render(r) : r[c.key]; });
        return out;
      })
    : rows;
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Data");
  const methodWs = XLSX.utils.aoa_to_sheet(METHODOLOGY_LINES);
  methodWs["!cols"] = [{ wch: 100 }];
  XLSX.utils.book_append_sheet(wb, methodWs, "Metodologi");
  XLSX.writeFile(wb, filename.endsWith(".xlsx") ? filename : filename + ".xlsx");
}

function ExportButton({ onClick, small }) {
  return (
    <button
      type="button"
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      title="Export ke Excel"
      className={`flex items-center gap-1 text-gray-400 hover:text-teal-700 transition-colors ${small ? "p-1" : "px-2 py-1 text-[0.6875rem] border border-gray-200 rounded-md hover:border-teal-300"}`}
    >
      <Download className={small ? "w-3 h-3" : "w-3 h-3"} />
      {!small && "Export"}
    </button>
  );
}

const getPosition = (r) =>
  r["Position_HR"] || r["Position_ABSENSI"] || r["Position_TIMESTAMP"] || r["Position_DOP"] || "-";

const getStatus = (r) => r["Employment Status_HR"] || r["Status_DOP"] || "-";
// Status kosong/nggak jelas TETAP diikutin (bukan otomatis dianggap terminate) —
// cuma yang eksplisit nunjukin resign/terminate/non-active yang di-exclude.
const isTerminatedStatus = (s) => /terminat|resign|non-?active|inactive/i.test(String(s || ""));

// Outlet reference coordinate, present only when the merger was run with
// OM + Outlet Master uploaded (see mergertool.html). Falls back to null
// when absent so callers can degrade gracefully.
const getOutletCoord = (r) => {
  const lat = toNum(r["Outlet Latitude"]);
  const lon = toNum(r["Outlet Longitude"]);
  return lat != null && lon != null ? { lat, lon } : null;
};

// Parses a date value that may already be a Date object, an Excel serial
// number, or a date string, returning a comparable Date (or null).
function formatDateShort(v) {
  const d = parseAnyDate(v);
  if (!d) return "-";
  return d.toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" });
}

// Masa kerja (dalam bulan penuh) dari Join Date sampai tanggal referensi
// (biasanya tanggal record itu sendiri). Dipakai buat nyiapin fondasi fitur
// target/tiering promotor — logic target-nya sendiri belum final, jadi cuma
// nampilin angka masa kerja dulu.
function monthsBetween(joinDateVal, refDateVal) {
  const from = parseAnyDate(joinDateVal);
  // tanggal referensi tidak terbaca → pakai hari ini daripada masa kerja kosong (kosong = Overview & target NCA ikut kosong)
  const to = parseAnyDate(refDateVal) || new Date();
  if (!from) return null;
  let months = (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth());
  if (to.getDate() < from.getDate()) months -= 1;
  return Math.max(0, months);
}

// Selisih hari (inklusif) antara 2 tanggal — dipakai buat hitung panjang
// periode data, fondasi metrik "Tingkat Kehadiran" (proxy efektivitas).
function daysBetween(dateA, dateB) {
  const a = parseAnyDate(dateA);
  const b = parseAnyDate(dateB);
  if (!a || !b) return null;
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.round(Math.abs(b - a) / msPerDay) + 1;
}

// Target NCA per bulan berdasarkan masa kerja — 3 tingkat, sesuai keputusan
// final: <1 bulan = 75, 1-<3 bulan = 120, ≥3 bulan = 150. Ini target buat
// metrik "NCA" (dari file NCA), BUKAN "Pencapaian" dari Tagging — dua hal beda.
function getTargetNCA(tenureMonths) {
  if (tenureMonths == null) return null;
  if (tenureMonths < 1) return 75;
  if (tenureMonths < 3) return 120;
  return 150;
}
function getTargetLabel(tenureMonths) {
  const t = getTargetNCA(tenureMonths);
  return t == null ? "-" : String(t);
}

// Ambil field Pencapaian (Tagging) & Kualitas (NCA) dari 1 baris data mentah
// hasil merge — field ini OPSIONAL (cuma ada kalau user upload file GAR/NCA
// di merger tool), makanya semua fallback ke null kalau nggak ketemu.
//
// FIX: file "GAR" (data_GAR_by_Promotor...xlsx, masuk slot Tagging) itu
// ternyata punya metrik GAR/NCA/Good SRC/Bad SRC/Unidentified Imei juga —
// cuma versi FLAT (1 angka per bulan berjalan, tanpa breakdown per brand),
// suffix-nya "_TAGGING" bukan "_NCA". Dulu extractPencapaianFields cuma baca
// field "_NCA" (dari file NCA 3-baris-header), jadi kalau user cuma upload
// GAR tanpa NCA, ncaGAR/ncaNCA dkk selalu null — makanya "Capaian NCA vs
// Target" & "Aktivitas vs GAR" nggak pernah muncul. Sekarang: field "_NCA"
// (lebih detail, breakdown per brand) tetap diutamakan kalau ada, tapi kalau
// nggak ada, fallback ke field flat "_TAGGING" dari file GAR.
// Tanggal biar gampang dibaca: "1 Sep 2026" (zona WIB). Data tanggal dari Excel
// sering ke-baca sebagai UTC dengan selisih beberapa detik (mis. 16:59:48Z =
// sebenarnya 00:00 WIB hari berikutnya), jadi dibulatkan ke jam terdekat dulu.
const BULAN_ID = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
function fmtTanggal(v) {
  if (v == null || v === "" || v === "-") return "-";
  if (typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v.trim())) {
    const [y, m, d] = v.trim().split("-").map(Number);
    return `${d} ${BULAN_ID[m - 1]} ${y}`;
  }
  const d = v instanceof Date ? v : new Date(v);
  if (Number.isNaN(d.getTime())) return String(v);
  const HOUR = 3600000;
  const wib = new Date(Math.round((d.getTime() + 7 * HOUR) / HOUR) * HOUR);
  return `${wib.getUTCDate()} ${BULAN_ID[wib.getUTCMonth()]} ${wib.getUTCFullYear()}`;
}

// Angka pencapaian (GAR/NCA/SRC/Pencapaian) dari CSV hasil mergertool lama bisa
// berformat Indonesia: ribuan pakai titik ("1.008" = seribu delapan), desimal
// pakai koma. toNum() biasa salah baca "1.008" jadi 1,008 (satu koma nol-nol-
// delapan) — akibatnya promotor dengan GAR >= 1000 salah masuk "GAR Rendah".
// Khusus metrik hitungan ini, pola "<1-3 digit>(.<3 digit>)+" selalu dibaca
// sebagai pemisah ribuan.
function toCount(v) {
  if (typeof v === "string") {
    const s = v.trim();
    if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) return toNum(s.replace(/\./g, "").replace(",", "."));
    if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) return toNum(s.replace(/,/g, ""));
  }
  return toNum(v);
}

function extractPencapaianFields(r) {
  const ncaGAR = toCount(r["GAR Total (Bulan Berjalan)_NCA"]);
  const ncaNCA = toCount(r["NCA Total (Bulan Berjalan)_NCA"]);
  const ncaGoodSRC = toCount(r["Good SRC Total (Bulan Berjalan)_NCA"]);
  const ncaBadSRC = toCount(r["Bad SRC Total (Bulan Berjalan)_NCA"]);
  const ncaUnidentified = toCount(r["Unidentified Imei Total (Bulan Berjalan)_NCA"]);
  const ncaFresh = toCount(r["Fresh Imei Total (Bulan Berjalan)_NCA"]);
  return {
    pencapaianXL: toCount(r["Pencapaian XL (Bulan Berjalan)_TAGGING"]),
    pencapaianAXIS: toCount(r["Pencapaian AXIS (Bulan Berjalan)_TAGGING"]),
    pencapaianSMART: toCount(r["Pencapaian SMART (Bulan Berjalan)_TAGGING"]),
    pencapaianTotal: toCount(r["Pencapaian Total (Bulan Berjalan)_TAGGING"]),
    ncaGAR: ncaGAR != null ? ncaGAR : toCount(r["GAR_TAGGING"]),
    ncaNCA: ncaNCA != null ? ncaNCA : toCount(r["NCA_TAGGING"]),
    ncaGoodSRC: ncaGoodSRC != null ? ncaGoodSRC : toCount(r["Good SRC_TAGGING"]),
    ncaBadSRC: ncaBadSRC != null ? ncaBadSRC : toCount(r["Bad SRC_TAGGING"]),
    ncaUnidentified: ncaUnidentified != null ? ncaUnidentified : toCount(r["Unidentified Imei_TAGGING"]),
    ncaFresh: ncaFresh != null ? ncaFresh : toCount(r["Fresh Imei_TAGGING"]),
    garRows: toCount(r["Baris GAR_TAGGING"]), // >1 = NIK ini punya beberapa baris di file GAR (angka sudah dijumlah mergertool v12)
  };
}

function parseAnyDate(v) {
  if (v == null || v === "" || v === "-") return null;
  if (v instanceof Date) return Number.isNaN(v.getTime()) ? null : v;
  if (typeof v === "number") {
    const epoch = Date.UTC(1899, 11, 30);
    return new Date(epoch + v * 86400000);
  }
  if (typeof v === "string") {
    const s = v.trim();
    // serial Excel yang ikut tertulis sebagai teks di CSV (mis. "46327" / "46327,29")
    if (/^\d{5}([.,]\d+)?$/.test(s)) return new Date(Date.UTC(1899, 11, 30) + parseFloat(s.replace(",", ".")) * 86400000);
    // dd/mm/yyyy atau dd-mm-yyyy (+ jam opsional) — format Indonesia, bukan mm/dd
    const m = s.match(/^(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2}))?)?/);
    if (m) {
      const d2 = new Date(+m[3], +m[2] - 1, +m[1], +(m[4] || 0), +(m[5] || 0), +(m[6] || 0));
      return Number.isNaN(d2.getTime()) ? null : d2;
    }
  }
  const d = new Date(v);
  return Number.isNaN(d.getTime()) ? null : d;
}

// Tanggal hari (YYYY-MM-DD) dari nilai apa pun (teks ISO, Date, serial Excel, dd/mm/yyyy). Dipakai buat mengelompokkan kunjungan per hari
// dan sebagai cadangan kalau kolom tanggal utama kosong/berformat beda.
function dayKey(v) {
  if (v == null || v === "" || v === "-") return null;
  if (typeof v === "string") {
    const m = v.trim().match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (m) return m[1] + "-" + m[2] + "-" + m[3];
  }
  const d = parseAnyDate(v);
  if (!d) return null;
  const utc = typeof v === "number" || (typeof v === "string" && /^\d{5}([.,]\d+)?$/.test(v.trim()));
  const y = utc ? d.getUTCFullYear() : d.getFullYear(), mo = (utc ? d.getUTCMonth() : d.getMonth()) + 1, da = utc ? d.getUTCDate() : d.getDate();
  return y + "-" + String(mo).padStart(2, "0") + "-" + String(da).padStart(2, "0");
}
// Tanggal kejadian satu baris: kolom utama dulu, lalu cadangan (nama kolom tanggal beda antar file/bulan).
const TS_DATE_COLS = ["Date_TIMESTAMP", "Date In_TIMESTAMP", "Creation Date_TIMESTAMP"];
const AB_DATE_COLS = ["Date_ABSENSI", "Time In_ABSENSI", "Creation Date_ABSENSI"];
function rowDateRaw(r, cols) {
  for (const c of cols) { const v = r[c]; if (v != null && v !== "" && v !== "-" && parseAnyDate(v)) return v; }
  return null;
}

// Fair status-anomaly check: only flags when we can PROVE the attendance/
// journey record happened AFTER the employee's resignation date (End Date).
// A status that is simply "not Active today" is NOT enough on its own —
// that only reflects today's HR snapshot, not the status on the day the
// record happened, so flagging on that alone would be misleading (it does
// NOT mean the attendance system let a resigned employee clock in).
function checkStatusAnomaly(status, recordDateVal, endDateVal) {
  const s = String(status || "").trim().toLowerCase();
  const isNonActive = !!s && s !== "-" && s !== "active";
  if (!isNonActive) return { flagged: false, verified: true };
  const recordDate = parseAnyDate(recordDateVal);
  const endDate = parseAnyDate(endDateVal);
  if (recordDate && endDate) {
    return { flagged: recordDate > endDate, verified: true };
  }
  // Non-active but no End Date to compare against — can't verify timing,
  // so we do NOT flag (avoids an unfair claim we can't back up).
  return { flagged: false, verified: false };
}

const describeFlagsTimestamp = (v) =>
  [v.zoneNotCompliant && `Zona Kurang (${v.distinctZoneCount}/3)`, v.gpsIdentical && "GPS Identik",
   v.farFromStore && `GPS Jauh dari Toko (${v.maxStoreDist !== null ? v.maxStoreDist.toFixed(0) : "-"}m)`,
   v.noOutletData && "GPS Toko N/A",
   v.noCoord && "No-GPS", v.statusAnomaly && "Status Non-Active"]
    .filter(Boolean).join(", ");

const describeFlagsAbsensi = (s) =>
  [s.gpsIssue && (s.noCoord ? "No-GPS" : `GPS Jauh dari Toko (${s.maxStoreDist !== null ? s.maxStoreDist.toFixed(0) : "-"}m)`),
   s.noOutletData && "GPS Toko N/A",
   s.statusAnomaly && "Status Non-Active",
   s.durationIssue && (s.noClockOut ? "No-Clockout" : s.shortShift ? "Durasi Pendek" : "Durasi Panjang")]
    .filter(Boolean).join(", ");

const TIMESTAMP_COLUMNS = [
  { key: "date", label: "Tgl", render: (r) => fmtTanggal(r.date) },
  { key: "employee_name", label: "Nama" },
  { key: "region", label: "Region" },
  { key: "cluster", label: "Cluster" },
  { key: "position", label: "Role" },
  { key: "status", label: "Status" },
  { key: "endDate", label: "End Date (Resign)", render: (v) => v.endDate ? formatDateShort(v.endDate) : "-" },
  { key: "joinDate", label: "Join Date", render: (v) => v.joinDate ? formatDateShort(v.joinDate) : "-" },
  { key: "tenureMonths", label: "Masa Kerja (Bulan)", render: (v) => v.tenureMonths != null ? v.tenureMonths.toLocaleString("id-ID") : "-" },
  { key: "individualAttendanceRate", label: "Efektivitas (Individu)", render: (v) => v.individualAttendanceRate != null ? v.individualAttendanceRate.toFixed(1).replace(".", ",") + "%" : "-" },
  { key: "individualComplianceRate", label: "Efisiensi (Individu)", render: (v) => v.individualComplianceRate != null ? v.individualComplianceRate.toFixed(1).replace(".", ",") + "%" : "-" },
  { key: "pencapaianTotal", label: "Pencapaian Total (Tagging)", render: (v) => v.pencapaian?.pencapaianTotal != null ? v.pencapaian.pencapaianTotal.toLocaleString("id-ID") : "-" },
  { key: "ncaGAR", label: "GAR (NCA)", render: (v) => v.pencapaian?.ncaGAR != null ? v.pencapaian.ncaGAR.toLocaleString("id-ID") : "-" },
  { key: "ncaNCA", label: "NCA", render: (v) => v.pencapaian?.ncaNCA != null ? v.pencapaian.ncaNCA.toLocaleString("id-ID") : "-" },
  { key: "ncaGoodSRC", label: "Good SRC (NCA)", render: (v) => v.pencapaian?.ncaGoodSRC != null ? v.pencapaian.ncaGoodSRC.toLocaleString("id-ID") : "-" },
  { key: "ncaBadSRC", label: "Bad SRC (NCA)", render: (v) => v.pencapaian?.ncaBadSRC != null ? v.pencapaian.ncaBadSRC.toLocaleString("id-ID") : "-" },
  { key: "target", label: "Target NCA/Bulan", render: (v) => getTargetLabel(v.tenureMonths) },
  { key: "checkinCount", label: "Absen" },
  { key: "distinctZoneCount", label: "Zona" },
  { key: "coordsList", label: "Koordinat Check-in (lat, lon)" },
  { key: "outletName", label: "Outlet", render: (v) => v.outletName || (v.rawOutletCode ? `(${v.rawOutletCode}) — nama tidak ditemukan` : "-") },
  { key: "outletPlayer", label: "Tipe Outlet", render: (v) => v.outletPlayer || "-" },
  { key: "distToStoreList", label: "Jarak ke Toko per Check-in (m)", render: (v) => v.distToStoreList || "-" },
  { key: "flags", label: "Flag", render: describeFlagsTimestamp },
];

const ABSENSI_COLUMNS = [
  { key: "date", label: "Tgl", render: (r) => fmtTanggal(r.date) },
  { key: "employee_name", label: "Nama" },
  { key: "region", label: "Region" },
  { key: "cluster", label: "Cluster" },
  { key: "position", label: "Role" },
  { key: "status", label: "Status" },
  { key: "endDate", label: "End Date (Resign)", render: (r) => r.endDate ? formatDateShort(r.endDate) : "-" },
  { key: "joinDate", label: "Join Date", render: (r) => r.joinDate ? formatDateShort(r.joinDate) : "-" },
  { key: "tenureMonths", label: "Masa Kerja (Bulan)", render: (r) => r.tenureMonths != null ? r.tenureMonths.toLocaleString("id-ID") : "-" },
  { key: "individualAttendanceRate", label: "Efektivitas (Individu)", render: (r) => r.individualAttendanceRate != null ? r.individualAttendanceRate.toFixed(1).replace(".", ",") + "%" : "-" },
  { key: "individualComplianceRate", label: "Efisiensi (Individu)", render: (r) => r.individualComplianceRate != null ? r.individualComplianceRate.toFixed(1).replace(".", ",") + "%" : "-" },
  { key: "pencapaianTotal", label: "Pencapaian Total (Tagging)", render: (r) => r.pencapaian?.pencapaianTotal != null ? r.pencapaian.pencapaianTotal.toLocaleString("id-ID") : "-" },
  { key: "ncaGAR", label: "GAR (NCA)", render: (r) => r.pencapaian?.ncaGAR != null ? r.pencapaian.ncaGAR.toLocaleString("id-ID") : "-" },
  { key: "ncaNCA", label: "NCA", render: (r) => r.pencapaian?.ncaNCA != null ? r.pencapaian.ncaNCA.toLocaleString("id-ID") : "-" },
  { key: "ncaGoodSRC", label: "Good SRC (NCA)", render: (r) => r.pencapaian?.ncaGoodSRC != null ? r.pencapaian.ncaGoodSRC.toLocaleString("id-ID") : "-" },
  { key: "ncaBadSRC", label: "Bad SRC (NCA)", render: (r) => r.pencapaian?.ncaBadSRC != null ? r.pencapaian.ncaBadSRC.toLocaleString("id-ID") : "-" },
  { key: "target", label: "Target NCA/Bulan", render: (r) => getTargetLabel(r.tenureMonths) },
  { key: "durHr", label: "Jam", render: (r) => r.durHr !== null ? r.durHr.toFixed(1) : "-" },
  { key: "coordIn", label: "Koordinat Check-in (lat, lon)" },
  { key: "coordOut", label: "Koordinat Check-out (lat, lon)" },
  { key: "outletName", label: "Outlet", render: (r) => r.outletName || (r.rawOutletCode ? `(${r.rawOutletCode}) — nama tidak ditemukan` : "-") },
  { key: "outletPlayer", label: "Tipe Outlet", render: (r) => r.outletPlayer || "-" },
  { key: "distToStoreIn", label: "Jarak Check-in ke Toko (m)", render: (r) => r.distToStoreIn !== null && r.distToStoreIn !== undefined ? r.distToStoreIn.toFixed(0) : "-" },
  { key: "distToStoreOut", label: "Jarak Check-out ke Toko (m)", render: (r) => r.distToStoreOut !== null && r.distToStoreOut !== undefined ? r.distToStoreOut.toFixed(0) : "-" },
  { key: "moveM", label: "Jarak In-Out (m)", render: (r) => r.moveM !== null ? r.moveM.toFixed(0) : "-" },
  { key: "flags", label: "Flag", render: describeFlagsAbsensi },
];

// ───────────────────────── Absensi (attendance) processing ─────────────────────────

function summarizeCoverage(items, idFn, dateFn) {
  const ids = new Set(items.map(idFn).filter((v) => v && v !== "-"));
  // PENTING: .sort() polos ngurutin berdasarkan teks (lexicographic), BUKAN
  // secara kronologis — kalau nilainya objek Date (bukan string rapi format
  // ISO), urutannya jadi ngaco (dateMin bisa jadi bukan tanggal paling awal
  // beneran). Comparator eksplisit ini yang bikin urutannya bener. TAPI itu
  // aja belum cukup — kalau ADA 1 nilai tanggal yang rusak/nggak valid
  // (new Date(v) jadi "Invalid Date"), comparator-nya balikin NaN buat baris
  // itu, dan hasil sortir jadi TIDAK BISA DIPREDIKSI (nilai rusak itu bisa
  // "nyasar" ke ujung manapun, bikin dateMin ATAU dateMax jadi "-" gantian).
  // Makanya nilai yang nggak valid di-filter DULU, sebelum disortir.
  const dates = items.map(dateFn)
    .filter((v) => v && v !== "-" && !Number.isNaN(new Date(v).getTime()))
    .sort((a, b) => new Date(a) - new Date(b));
  return {
    uniqueEmployees: ids.size,
    employeeIds: ids,
    dateMin: dates.length ? dates[0] : null,
    dateMax: dates.length ? dates[dates.length - 1] : null,
  };
}

function processAbsensi(rows, moveThresholdM, shortHr, longHr) {
  // Cuma In Store Promotor & Out Store Promotor yang masuk hitungan anomali —
  // role lain (SPV, Canvasser, dll) di-exclude dari analisis ini. Karyawan
  // yang statusnya Terminate/resign/non-active juga di-exclude total dari
  // sini — statusnya nggak jelas/kosong tetap DIIKUTIN (bukan Terminate).
  const scopedRows = rows.filter((r) => {
    const t = classifyPromotorType(getPosition(r));
    if (t !== "In Store Promotor" && t !== "Out Store Promotor") return false;
    return !isTerminatedStatus(getStatus(r));
  });
  const shifts = scopedRows.map((r) => {
    let latIn = toNum(r["Latitude In_ABSENSI"]);
    let lonIn = toNum(r["Longitude In_ABSENSI"]);
    let latOut = toNum(r["Latitude Out_ABSENSI"]);
    let lonOut = toNum(r["Longitude Out_ABSENSI"]);
    // (0,0) is a common sentinel for "GPS failed to capture" — treat as missing.
    if (latIn === 0 && lonIn === 0) { latIn = null; lonIn = null; }
    if (latOut === 0 && lonOut === 0) { latOut = null; lonOut = null; }
    const hasIn = latIn !== null && lonIn !== null;
    const hasOut = latOut !== null && lonOut !== null;
    const inOutDistM = hasIn && hasOut ? haversineMeters({ lat: latIn, lon: lonIn }, { lat: latOut, lon: lonOut }) : null;

    // Preferred comparison: check-in/out GPS vs the assigned OUTLET's actual
    // coordinate (from OM + Outlet Master, joined via Sales Code in the
    // merger tool). Falls back to comparing check-in vs check-out to each
    // other only when no outlet reference is available in this data.
    // Out Store (SDS/DS) kerjanya keliling, nggak terikat 1 toko → OM/koordinat
    // toko TIDAK dipakai buat mereka (nggak ada cek jarak-ke-toko, nggak ada GPS Toko N/A).
    const isOutStore = classifyPromotorType(getPosition(r)) === "Out Store Promotor";
    const outlet = isOutStore ? null : getOutletCoord(r);
    const distToStoreIn = outlet && hasIn ? haversineMeters({ lat: latIn, lon: lonIn }, outlet) : null;
    const distToStoreOut = outlet && hasOut ? haversineMeters({ lat: latOut, lon: lonOut }, outlet) : null;
    const usingStoreRef = !!outlet;
    // Only claim "far from store" when we actually HAVE a store to compare
    // against — without an outlet reference we can't verify anything, so we
    // report that gap plainly (noOutletData) instead of guessing via in-vs-out.
    const farFromStore = usingStoreRef
      ? (distToStoreIn !== null && distToStoreIn > moveThresholdM) || (distToStoreOut !== null && distToStoreOut > moveThresholdM)
      : false;
    const noOutletData = !isOutStore && !usingStoreRef && hasIn;
    const maxStoreDist = usingStoreRef ? Math.max(distToStoreIn ?? 0, distToStoreOut ?? 0) : null;

    const durHr = toNum(r["Time Duration Adj (Hours)_ABSENSI"] ?? r["Time Duration (Hours)_ABSENSI"]);
    const position = getPosition(r);
    const status = getStatus(r);
    const endDate = r["End Date_HR"] ?? r["End Date_DOP"] ?? null;
    const joinDate = r["Join Date_DOP"] ?? null;
    const pencapaian = extractPencapaianFields(r);
    const dateRaw = rowDateRaw(r, AB_DATE_COLS);
    const tenureMonths = monthsBetween(joinDate, dateRaw);
    const statusCheck = checkStatusAnomaly(status, dateRaw, endDate);
    const noCoord = !hasIn;
    const noClockOut = !String(r["Time Out_ABSENSI"] || "").trim();
    const shortShift = durHr !== null && durHr < shortHr;
    const longShift = durHr !== null && durHr > longHr;

    return {
      date: dayKey(dateRaw) || dateRaw || "-",
      employee_id: r["Employee ID"] || "-",
      employee_name: r["Employee Name_ABSENSI"] || r["Employee ID"] || "-",
      region: r["Region_DOP"] || "-",
      cluster: r["Cluster_DOP"] || "-",
      position,
      status,
      joinDate,
      tenureMonths,
      pencapaian,
      promotorType: classifyPromotorType(position),
      durHr,
      noClockOut,
      shortShift,
      longShift,
      moveM: inOutDistM,
      outletName: outlet ? (r["Outlet Name"] || "-") : null,
      outletPlayer: isOutStore ? null : (r["Outlet Player"] || null), // Player / Non Player (dari file Outlet Info)
      rawOutletCode: r["Outlet Code"] || null,
      distToStoreIn,
      distToStoreOut,
      maxStoreDist,
      usingStoreRef,
      noOutletData,
      farFromStore,
      coordIn: latIn == null ? "(kosong)" : `(${latIn}, ${lonIn})`,
      coordOut: latOut == null ? "(kosong)" : `(${latOut}, ${lonOut})`,
      noCoord,
      // 3 currently-detectable signals given field data limitations. "No
      // Outlet Data" surfaces here too (not as a real GPS claim) so the gap
      // is visible instead of silently passing through unflagged.
      gpsIssue: noCoord || farFromStore || noOutletData,
      endDate,
      statusAnomaly: statusCheck.flagged,
      statusUnverified: !statusCheck.verified,
      durationIssue: noClockOut || shortShift || longShift,
    };
  });

  const total = shifts.length;
  const isFlagged = (s) => s.gpsIssue || s.statusAnomaly || s.durationIssue;
  const uniquePeople = (pred) => new Set(shifts.filter(pred).map((s) => s.employee_id).filter(Boolean)).size;
  const uniqueOutlets = (pred) => new Set(shifts.filter(pred).map((s) => s.rawOutletCode).filter(Boolean)).size;

  const anomalyCounts = {
    // GPS is split into 3 distinct signals instead of one bucket — lumping
    // them together previously made "missing outlet data" (a data-completeness
    // gap, not real GPS misbehavior) inflate the same number as genuine
    // far-from-store cases.
    gpsFar: uniquePeople((s) => s.farFromStore), // # promotor (unique), not hit-count
    gpsNoCoord: shifts.filter((s) => s.noCoord).length,
    gpsNoOutlet: uniqueOutlets((s) => s.noOutletData), // # toko (unique), not hit-count
    status: uniquePeople((s) => s.statusAnomaly), // # promotor (unique), not hit-count
    duration: shifts.filter((s) => s.durationIssue).length,
  };

  const byRole = {};
  shifts.forEach((s) => {
    byRole[s.position] = byRole[s.position] || { role: s.position, anomali: 0, total: 0 };
    byRole[s.position].total++;
    if (isFlagged(s)) byRole[s.position].anomali++;
  });

  // Same grouping but counting UNIQUE PROMOTOR per role, not activity rows —
  // used for the "role with most anomali" Key Insight so it reads as people,
  // not raw hit-count.
  const byRolePeopleRaw = {};
  shifts.forEach((s) => {
    if (!s.employee_id) return;
    byRolePeopleRaw[s.position] = byRolePeopleRaw[s.position] || { role: s.position, peopleSet: new Set(), anomaliSet: new Set() };
    byRolePeopleRaw[s.position].peopleSet.add(s.employee_id);
    if (isFlagged(s)) byRolePeopleRaw[s.position].anomaliSet.add(s.employee_id);
  });
  const byRolePeople = Object.values(byRolePeopleRaw)
    .map((r) => ({ role: r.role, anomaliPeople: r.anomaliSet.size, totalPeople: r.peopleSet.size }))
    .sort((a, b) => b.anomaliPeople - a.anomaliPeople);
  const worstRolePeople = byRolePeople.length && byRolePeople[0].anomaliPeople > 0 ? byRolePeople[0] : null;

  const byPromotorType = {};
  shifts.forEach((s) => {
    byPromotorType[s.promotorType] = byPromotorType[s.promotorType] || { type: s.promotorType, anomali: 0, total: 0 };
    byPromotorType[s.promotorType].total++;
    if (isFlagged(s)) byPromotorType[s.promotorType].anomali++;
  });

  const byDate = {};
  shifts.forEach((s) => {
    byDate[s.date] = byDate[s.date] || { date: s.date, anomali: 0, total: 0 };
    byDate[s.date].total++;
    if (isFlagged(s)) byDate[s.date].anomali++;
  });

  const flagged = shifts.filter(isFlagged);
  const byRoleArr = Object.values(byRole).sort((a, b) => b.anomali - a.anomali);
  const byDateArr = Object.values(byDate).sort((a, b) => (a.date > b.date ? 1 : -1));
  const worstRole = byRoleArr.length ? [...byRoleArr].sort((a, b) => b.anomali - a.anomali)[0] : null;
  const worstDate = byDateArr.length ? [...byDateArr].sort((a, b) => b.anomali - a.anomali)[0] : null;
  const coverage = summarizeCoverage(shifts, (s) => s.employee_id, (s) => s.date);

  return {
    total,
    all: shifts,
    anomalyCounts,
    byRole: byRoleArr,
    byPromotorType,
    byPromotorTypeChart: Object.values(byPromotorType).sort((a, b) => b.anomali - a.anomali),
    byDate: byDateArr,
    flagged,
    worstRole,
    worstRolePeople,
    worstDate,
    coverage,
    topOffenders: topNWithRole(flagged, (s) => s.employee_name, (s) => s.position, 5),
  };
}

// ───────────────────────── Timestamp (journey/visit) processing ─────────────────────────

// HARPA time-card zones — a check-in's hour determines which window it
// falls in. Multiple check-ins in the same zone only count once toward the
// "3 different zones" requirement.
function deriveZone(v) {
  let hour = null;
  if (v instanceof Date) hour = v.getHours();
  else if (typeof v === "number") hour = Math.floor((v % 1) * 24);
  else if (typeof v === "string") {
    const m = v.match(/(\d{1,2}):(\d{2})/);
    if (m) hour = parseInt(m[1], 10);
  }
  if (hour == null || Number.isNaN(hour)) return null;
  if (hour >= 7 && hour <= 10) return "Pagi";
  if (hour >= 11 && hour <= 14) return "Siang";
  if (hour >= 15 && hour <= 18) return "Sore";
  if (hour >= 19 && hour <= 22) return "Malam 1";
  if (hour === 23 || hour === 0) return "Malam 2";
  return null;
}

// Urutan zona resmi sepanjang hari — dipakai buat ngecek "berturut-turut tanpa
// lompat", bukan cuma "jumlah zona berbeda >= 3". Contoh: Pagi+Siang+Sore lolos
// (3 beruntun), tapi Pagi+Sore+Malam 1 GAGAL (lompat Siang) walau sama-sama 3
// zona berbeda.
const ZONE_ORDER = ["Pagi", "Siang", "Sore", "Malam 1", "Malam 2"];
function hasConsecutiveZones(zoneSet) {
  let run = 0;
  for (const z of ZONE_ORDER) {
    if (zoneSet.has(z)) {
      run++;
      if (run >= 3) return true;
    } else {
      run = 0;
    }
  }
  return false;
}

// Deliberately EXACT match — no rounding. "GPS identik" means the raw
// latitude/longitude values are precisely the same, not just close.
const coordKey = (lat, lon) => (lat == null || lon == null ? null : lat + "," + lon);

function processTimestamp(rows, storeThresholdM) {
  // Cuma In Store Promotor & Out Store Promotor yang masuk hitungan anomali.
  // Karyawan Terminate/resign/non-active di-exclude total.
  const scopedRows = rows.filter((r) => {
    const t = classifyPromotorType(getPosition(r));
    if (t !== "In Store Promotor" && t !== "Out Store Promotor") return false;
    return !isTerminatedStatus(getStatus(r));
  });

  // Compliance HARPA dinilai PER HARI per karyawan (butuh minimal 3 check-in
  // di 3 zona waktu berbeda dalam 1 hari), jadi group dulu sebelum dinilai.
  const groups = new Map();
  scopedRows.forEach((r) => {
    const key = (r["Employee ID"] ?? "-") + "|" + (dayKey(rowDateRaw(r, TS_DATE_COLS)) || "-");
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(r);
  });

  const visits = [...groups.values()].map((groupRows) => {
    const first = groupRows[0];
    const position = getPosition(first);
    const status = getStatus(first);
    const endDate = first["End Date_HR"] ?? first["End Date_DOP"] ?? null;
    const joinDate = first["Join Date_DOP"] ?? null;
    const pencapaian = extractPencapaianFields(first);
    const dateRaw = rowDateRaw(first, TS_DATE_COLS);
    const tenureMonths = monthsBetween(joinDate, dateRaw);
    const statusCheck = checkStatusAnomaly(status, dateRaw, endDate);

    // Out Store: OM/koordinat toko nggak dipakai (kerja keliling) — lihat processAbsensi.
    const isOutStore = classifyPromotorType(position) === "Out Store Promotor";
    const outlet = isOutStore ? null : getOutletCoord(first);
    const checks = groupRows.map((r) => {
      let lat = toNum(r["Latitude In_TIMESTAMP"]);
      let lon = toNum(r["Longitude In_TIMESTAMP"]);
      // (0,0) is a common sentinel for "GPS failed to capture", not a real
      // location — treat it the same as missing, not as a valid coordinate.
      if (lat === 0 && lon === 0) { lat = null; lon = null; }
      const distToStore = outlet && lat != null && lon != null ? haversineMeters({ lat, lon }, outlet) : null;
      return { zone: deriveZone(r["Start Time_TIMESTAMP"]), lat, lon, distToStore };
    });

    const distinctZones = new Set(checks.map((c) => c.zone).filter(Boolean));
    const checkinCount = groupRows.length;
    // Comply = ada MINIMAL 3 zona BERTURUT-TURUT (nggak boleh lompat) dari urutan
    // Pagi -> Siang -> Sore -> Malam 1 -> Malam 2. Contoh: Pagi+Siang+Sore = comply;
    // Pagi+Sore+Malam 1 = TIDAK comply (lompat Siang), walau sama-sama 3 zona beda.
    const zoneNotCompliant = !hasConsecutiveZones(distinctZones);

    // Rule 3: GPS identik antar check-in di hari yang sama.
    const seen = new Set();
    let gpsIdentical = false;
    checks.forEach((c) => {
      const key = coordKey(c.lat, c.lon);
      if (!key) return;
      if (seen.has(key)) gpsIdentical = true;
      seen.add(key);
    });

    const noCoord = checks.some((c) => c.lat == null || c.lon == null);
    // human-readable list of every check-in's coordinate for this day, so it's
    // visible (and exportable) exactly which raw lat/lon values were compared.
    const coordsList = checks.map((c) => (c.lat == null ? "(kosong)" : `(${c.lat}, ${c.lon})`)).join(" | ");
    const distToStoreList = outlet
      ? checks.map((c) => (c.distToStore == null ? "-" : c.distToStore.toFixed(0))).join(" | ")
      : null;
    const farFromStore = outlet ? checks.some((c) => c.distToStore !== null && c.distToStore > storeThresholdM) : false;
    const storeDists = checks.map((c) => c.distToStore).filter((d) => d !== null);
    const maxStoreDist = outlet && storeDists.length ? Math.max(...storeDists) : null;
    // No outlet reference at all for this employee (didn't match via Sales
    // Code -> OM -> Outlet Master) — report that plainly instead of
    // silently skipping the store-distance check.
    const noOutletData = !isOutStore && !outlet && checks.some((c) => c.lat != null);

    return {
      date: dayKey(dateRaw) || dateRaw || "-",
      employee_id: first["Employee ID"] || "-",
      employee_name: first["Employee Name_TIMESTAMP"] || first["Employee ID"] || "-",
      region: first["Region_DOP"] || "-",
      cluster: first["Cluster_DOP"] || "-",
      position,
      status,
      joinDate,
      tenureMonths,
      pencapaian,
      promotorType: classifyPromotorType(position),
      checkinCount,
      distinctZoneCount: distinctZones.size,
      coordsList,
      outletName: outlet ? (first["Outlet Name"] || "-") : null,
      outletPlayer: isOutStore ? null : (first["Outlet Player"] || null),
      rawOutletCode: first["Outlet Code"] || null,
      distToStoreList,
      maxStoreDist,
      farFromStore,
      noOutletData,
      zoneNotCompliant,
      gpsIdentical,
      noCoord,
      endDate,
      statusAnomaly: statusCheck.flagged,
      statusUnverified: !statusCheck.verified,
    };
  });

  const total = visits.length;
  const isFlagged = (v) => v.zoneNotCompliant || v.gpsIdentical || v.noCoord || v.statusAnomaly || v.farFromStore;
  const uniquePeopleTs = (pred) => new Set(visits.filter(pred).map((v) => v.employee_id).filter(Boolean)).size;
  const uniqueOutletsTs = (pred) => new Set(visits.filter(pred).map((v) => v.rawOutletCode).filter(Boolean)).size;

  const anomalyCounts = {
    zone: visits.filter((v) => v.zoneNotCompliant).length, // # absensi <3x/hari (hit-count)
    gpsIdentical: visits.filter((v) => v.gpsIdentical).length, // Hits
    noCoord: visits.filter((v) => v.noCoord).length,
    status: uniquePeopleTs((v) => v.statusAnomaly), // # promotor (unique), not hit-count
    farFromStore: uniquePeopleTs((v) => v.farFromStore), // # promotor (unique), not hit-count
    noOutletData: uniqueOutletsTs((v) => v.noOutletData), // # toko (unique), not hit-count
  };
  const gpsIdenticalPeople = new Set(visits.filter((v) => v.gpsIdentical).map((v) => v.employee_id)).size;

  const byRole = {};
  visits.forEach((v) => {
    byRole[v.position] = byRole[v.position] || { role: v.position, anomali: 0, total: 0 };
    byRole[v.position].total++;
    if (isFlagged(v)) byRole[v.position].anomali++;
  });

  const byRolePeopleRawTs = {};
  visits.forEach((v) => {
    if (!v.employee_id) return;
    byRolePeopleRawTs[v.position] = byRolePeopleRawTs[v.position] || { role: v.position, peopleSet: new Set(), anomaliSet: new Set() };
    byRolePeopleRawTs[v.position].peopleSet.add(v.employee_id);
    if (isFlagged(v)) byRolePeopleRawTs[v.position].anomaliSet.add(v.employee_id);
  });
  const byRolePeople = Object.values(byRolePeopleRawTs)
    .map((r) => ({ role: r.role, anomaliPeople: r.anomaliSet.size, totalPeople: r.peopleSet.size }))
    .sort((a, b) => b.anomaliPeople - a.anomaliPeople);
  const worstRolePeople = byRolePeople.length && byRolePeople[0].anomaliPeople > 0 ? byRolePeople[0] : null;

  const byPromotorType = {};
  visits.forEach((v) => {
    byPromotorType[v.promotorType] = byPromotorType[v.promotorType] || { type: v.promotorType, anomali: 0, total: 0 };
    byPromotorType[v.promotorType].total++;
    if (isFlagged(v)) byPromotorType[v.promotorType].anomali++;
  });

  const byDate = {};
  visits.forEach((v) => {
    byDate[v.date] = byDate[v.date] || { date: v.date, anomali: 0, total: 0 };
    byDate[v.date].total++;
    if (isFlagged(v)) byDate[v.date].anomali++;
  });

  const flagged = visits.filter(isFlagged);
  const byRoleArr = Object.values(byRole).sort((a, b) => b.anomali - a.anomali);
  const byDateArr = Object.values(byDate).sort((a, b) => (a.date > b.date ? 1 : -1));
  const worstRole = byRoleArr.length ? [...byRoleArr].sort((a, b) => b.anomali - a.anomali)[0] : null;
  const worstDate = byDateArr.length ? [...byDateArr].sort((a, b) => b.anomali - a.anomali)[0] : null;
  const coverage = summarizeCoverage(visits, (v) => v.employee_id, (v) => v.date);

  return {
    total,
    all: visits,
    anomalyCounts,
    gpsIdenticalPeople,
    byRole: byRoleArr,
    byPromotorType,
    byPromotorTypeChart: Object.values(byPromotorType).sort((a, b) => b.anomali - a.anomali),
    byDate: byDateArr,
    flagged,
    worstRole,
    worstRolePeople,
    worstDate,
    coverage,
    topOffenders: topNWithRole(flagged, (v) => v.employee_name, (v) => v.position, 5),
  };
}

// ───────────────────────── Key Insights ─────────────────────────

function computeInsights(timestampResult, absensiResult) {
  const insights = [];

  if (timestampResult && timestampResult.total > 0) {
    const rate = ((timestampResult.flagged.length / timestampResult.total) * 100).toFixed(1).replace(".", ",");
    insights.push(`Anomali Timestamp: ${rate}%`);
    if (timestampResult.worstRolePeople) {
      insights.push(`Anomali Role Timestamp (${timestampResult.worstRolePeople.role}): ${timestampResult.worstRolePeople.anomaliPeople.toLocaleString("id-ID")} promotor`);
    }
  }

  if (absensiResult && absensiResult.total > 0) {
    const rate = ((absensiResult.flagged.length / absensiResult.total) * 100).toFixed(1).replace(".", ",");
    insights.push(`Anomali Absensi: ${rate}%`);
    if (absensiResult.worstRolePeople) {
      insights.push(`Anomali Role Absensi (${absensiResult.worstRolePeople.role}): ${absensiResult.worstRolePeople.anomaliPeople.toLocaleString("id-ID")} promotor`);
    }
  }

  if (timestampResult && absensiResult && timestampResult.total > 0 && absensiResult.total > 0) {
    const tRate = timestampResult.flagged.length / timestampResult.total;
    const aRate = absensiResult.flagged.length / absensiResult.total;
    if (tRate > aRate * 1.2) insights.push("Anomali Lebih Tinggi: Timestamp");
    else if (aRate > tRate * 1.2) insights.push("Anomali Lebih Tinggi: Absensi");
  }

  const gpsFarPeople = (timestampResult?.anomalyCounts.farFromStore ?? 0) + (absensiResult?.anomalyCounts.gpsFar ?? 0);
  const gpsNoOutletToko = Math.max(timestampResult?.anomalyCounts.noOutletData ?? 0, absensiResult?.anomalyCounts.gpsNoOutlet ?? 0);
  if (gpsFarPeople > 0) insights.push(`GPS Jauh dari Toko: ${gpsFarPeople.toLocaleString("id-ID")} promotor`);
  if (gpsNoOutletToko > 0) insights.push(`Toko Data GPS Belum Lengkap: ${gpsNoOutletToko.toLocaleString("id-ID")} toko`);

  const combinedTop = new Map();
  [timestampResult, absensiResult].forEach((res) => {
    if (!res) return;
    res.topOffenders.forEach((o) => {
      combinedTop.set(o.name, (combinedTop.get(o.name) || 0) + o.count);
    });
  });
  const topPerson = [...combinedTop.entries()].sort((a, b) => b[1] - a[1])[0];
  if (topPerson) insights.push(`Anomali Tertinggi (Gabungan): ${topPerson[0]} (${topPerson[1].toLocaleString("id-ID")} kejadian)`);

  return insights;
}

// Klasifikasi Efektivitas & Efisiensi berbasis data PENCAPAIAN BENERAN (dari
// Tagging & NCA) — beda dari section "Proxy Efisiensi & Efektivitas" yang
// berbasis pola kerja doang. Cuma promotor yang punya DUA-DUANYA data
// (Tagging & NCA lengkap) yang dinilai — kalau cuma punya salah satu,
// di-skip (nggak masuk hitungan) biar hasilnya adil/nggak setengah-setengah.
// ── Cek kualitas data GAR/NCA ──
// Dua rumus ini terbukti berlaku 100% di file GAR & NCA asli (8.267 + 8.125 baris dicek):
//   NCA = Fresh IMEI + Good SRC
//   GAR = NCA + Bad SRC + Unidentified IMEI
// Kalau angka promotor melanggar rumus → datanya patut dicurigai (salah ketik,
// kolom bergeser, atau gabungan sumber yang beda bulan). Ditambah: angka sangat
// tinggi (>= 10x target) & NIK yang punya banyak baris di file GAR.
const CEK_ATURAN = {
  ncaFresh: "NCA ≠ Fresh IMEI + Good SRC",
  garNca: "GAR ≠ NCA + Bad SRC + Unidentified IMEI",
  ekstrem: "Angka sangat tinggi (GAR ≥ 10× target)",
  nikGanda: "NIK punya beberapa baris di file GAR (angka dijumlah)",
};
function cekDataPerson({ gar, nca, fresh, good, bad, unid, target, garRows }) {
  const out = [];
  if (nca != null && fresh != null && good != null && nca !== fresh + good) out.push("ncaFresh");
  if (gar != null && nca != null && bad != null && unid != null && gar !== nca + bad + unid) out.push("garNca");
  if (gar != null && target && gar >= 10 * target) out.push("ekstrem");
  if (garRows != null && garRows > 1) out.push("nikGanda");
  return out;
}
function computeCekDataGAR(timestampResult, absensiResult) {
  const allRows = [...(timestampResult?.all || []), ...(absensiResult?.all || [])];
  const per = new Map();
  allRows.forEach((r) => {
    if (!r.employee_id) return;
    const e = per.get(r.employee_id) || { id: r.employee_id, name: null, region: null, cluster: null, tenure: null, p: null, promotorType: null };
    if (!e.name && r.employee_name && r.employee_name !== "-") e.name = r.employee_name;
    if (!e.promotorType && r.promotorType) e.promotorType = r.promotorType;
    if (!e.region && r.region && r.region !== "-") e.region = r.region;
    if (!e.cluster && r.cluster && r.cluster !== "-") e.cluster = r.cluster;
    if (e.tenure == null && r.tenureMonths != null) e.tenure = r.tenureMonths;
    if (!e.p && r.pencapaian && r.pencapaian.ncaGAR != null) e.p = r.pencapaian;
    per.set(r.employee_id, e);
  });
  const rows = [];
  const counts = { ncaFresh: 0, garNca: 0, ekstrem: 0, nikGanda: 0 };
  let total = 0;
  per.forEach((e) => {
    if (!e.p) return;
    total++;
    const target = e.tenure != null ? getTargetNCA(e.tenure) : null;
    const issues = cekDataPerson({ gar: e.p.ncaGAR, nca: e.p.ncaNCA, fresh: e.p.ncaFresh, good: e.p.ncaGoodSRC, bad: e.p.ncaBadSRC, unid: e.p.ncaUnidentified, target, garRows: e.p.garRows });
    issues.forEach((k) => counts[k]++);
    if (issues.length) rows.push({
      employee_name: e.name || e.id, tipePromotor: tipePromotorLabel(e.promotorType), wilayah: [e.cluster, e.region].filter(Boolean).join(" · "), gar: e.p.ncaGAR, nca: e.p.ncaNCA,
      fresh: e.p.ncaFresh, good: e.p.ncaGoodSRC, bad: e.p.ncaBadSRC, unid: e.p.ncaUnidentified, target, issues,
      temuan: issues.map((k) => CEK_ATURAN[k]).join("; "),
    });
  });
  return { total, counts, rows };
}
function tipePromotorLabel(t) {
  return t === "In Store Promotor" ? "In Store" : t === "Out Store Promotor" ? "Out Store" : "-";
}

const CEK_DATA_COLUMNS = [
  { key: "employee_name", label: "Nama" },
  { key: "tipePromotor", label: "Tipe Promotor" },
  { key: "wilayah", label: "Cluster · Region" },
  { key: "gar", label: "GAR" }, { key: "nca", label: "NCA" }, { key: "fresh", label: "Fresh IMEI" },
  { key: "good", label: "Good SRC" }, { key: "bad", label: "Bad SRC" }, { key: "unid", label: "Unident." },
  { key: "target", label: "Target" },
  { key: "temuan", label: "Temuan" },
];

// Riwayat aktivitas 1 promotor (gabungan Absensi + Timestamp) buat popup detail
// waktu nama di Top 3 diklik.
const PERSON_ACTIVITY_COLUMNS = [
  { key: "date", label: "Tanggal", render: (r) => fmtTanggal(r.date) },
  { key: "sumber", label: "Sumber" },
  { key: "outletName", label: "Outlet", render: (r) => r.outletName || (r.rawOutletCode ? `(${r.rawOutletCode})` : "-") },
  { key: "outletPlayer", label: "Tipe Outlet", render: (r) => r.outletPlayer || "-" },
  { key: "aktivitas", label: "Aktivitas" },
  { key: "flags", label: "Catatan Anomali", render: (r) => r.flags || "-" },
];
function buildPersonRows(employeeId, timestampResult, absensiResult) {
  const ab = (absensiResult?.all || []).filter((s) => s.employee_id === employeeId).map((s) => ({
    date: s.date, sumber: "Absensi", outletName: s.outletName, rawOutletCode: s.rawOutletCode, outletPlayer: s.outletPlayer,
    aktivitas: s.durHr != null ? `${s.durHr.toFixed(1).replace(".", ",")} jam` : "-", flags: describeFlagsAbsensi(s),
  }));
  const ts = (timestampResult?.all || []).filter((v) => v.employee_id === employeeId).map((v) => ({
    date: v.date, sumber: "Timestamp", outletName: v.outletName, rawOutletCode: v.rawOutletCode, outletPlayer: v.outletPlayer,
    aktivitas: `${v.checkinCount} check-in, ${v.distinctZoneCount} zona`, flags: describeFlagsTimestamp(v),
  }));
  return [...ab, ...ts].sort((a, b) => String(b.date).localeCompare(String(a.date)));
}

function TopList({ title, items, unit, showDays, onItemClick }) {
  if (!items || items.length === 0) return null;
  return (
    <div className="mt-2.5 pt-2 border-t border-black/5">
      <div className="text-[0.625rem] font-semibold text-gray-500 uppercase tracking-wide mb-1">{title}{onItemClick ? " · klik nama untuk detail" : ""}</div>
      <ol className="space-y-0.5">
        {items.map((it, i) => (
          <li key={it.id + i}>
            <button type="button" onClick={onItemClick ? () => onItemClick(it) : undefined} disabled={!onItemClick}
              className={`w-full flex items-baseline justify-between gap-2 text-left text-[0.75rem] text-gray-800 rounded px-1 -mx-1 ${onItemClick ? "hover:bg-black/5 cursor-pointer" : "cursor-default"}`}>
              <span className="min-w-0 truncate"><b>{i + 1}.</b> <span className={onItemClick ? "underline decoration-dotted underline-offset-2" : ""}>{it.name}</span>{it.promotorType ? <span className={`ml-1 px-1 rounded text-[0.5625rem] font-semibold ${it.promotorType === "In Store Promotor" ? "bg-sky-100 text-sky-700" : "bg-orange-100 text-orange-700"}`}>{tipePromotorLabel(it.promotorType)}</span> : null}{it.player ? <span className={`ml-1 px-1 rounded text-[0.5625rem] font-semibold ${it.player === "Player" ? "bg-emerald-100 text-emerald-700" : "bg-gray-200 text-gray-600"}`}>{it.player}</span> : null}{it.sub ? <span className="text-gray-400 text-[0.625rem]"> · {it.sub}</span> : null}</span>
              <span className="shrink-0 text-gray-600">{it.value.toLocaleString("id-ID")}/{it.target}{unit ? " " + unit : ""}{showDays ? ` · ${it.days} hr` : ""}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

function computePencapaianSummary(timestampResult, absensiResult) {
  const allRows = [...(timestampResult?.all || []), ...(absensiResult?.all || [])];
  const perPerson = new Map();
  allRows.forEach((r) => {
    if (!r.employee_id) return;
    const existing = perPerson.get(r.employee_id) || { tenureMonths: null, pencapaian: null, id: r.employee_id, name: null, region: null, cluster: null, outletPlayer: null, promotorType: null };
    if (!existing.name && r.employee_name && r.employee_name !== "-") existing.name = r.employee_name;
    if (!existing.outletPlayer && r.outletPlayer) existing.outletPlayer = r.outletPlayer;
    if (!existing.promotorType && r.promotorType) existing.promotorType = r.promotorType;
    if (!existing.region && r.region && r.region !== "-") existing.region = r.region;
    if (!existing.cluster && r.cluster && r.cluster !== "-") existing.cluster = r.cluster;
    if (existing.tenureMonths == null && r.tenureMonths != null) existing.tenureMonths = r.tenureMonths;
    if (r.pencapaian && (r.pencapaian.pencapaianTotal != null || r.pencapaian.ncaGAR != null)) {
      existing.pencapaian = Object.assign({}, existing.pencapaian || {}, r.pencapaian);
    }
    perPerson.set(r.employee_id, existing);
  });

  const buckets = {
    efektifEfisien: 0, efektifTidakEfisien: 0, tidakEfektifEfisien: 0, tidakEfektifTidakEfisien: 0, baruBergabung: 0,
  };
  let totalDinilai = 0;

  perPerson.forEach((e) => {
    const p = e.pencapaian;
    const hasPencapaian = p && p.pencapaianTotal != null;
    const hasNCA = p && p.ncaGAR != null;
    if (!hasPencapaian || !hasNCA) return; // butuh DUA-DUANYA biar bisa dinilai lengkap

    if (e.tenureMonths != null && e.tenureMonths < 3) {
      buckets.baruBergabung++;
      totalDinilai++;
      return;
    }

    const efektif = p.pencapaianTotal >= 150;

    const ratios = [];
    if (p.ncaGAR > 0 && p.ncaNCA != null) ratios.push((p.ncaNCA / p.ncaGAR) * 100);
    const denom = (p.ncaGoodSRC || 0) + (p.ncaBadSRC || 0) + (p.ncaUnidentified || 0);
    if (denom > 0) ratios.push((p.ncaGoodSRC / denom) * 100);
    if (ratios.length === 0) return; // GAR=0 dan Good/Bad/Unidentified semua 0, nggak bisa dihitung
    const efisienScore = ratios.reduce((a, b) => a + b, 0) / ratios.length;
    const efisien = efisienScore >= 50;

    totalDinilai++;
    if (efektif && efisien) buckets.efektifEfisien++;
    else if (efektif && !efisien) buckets.efektifTidakEfisien++;
    else if (!efektif && efisien) buckets.tidakEfektifEfisien++;
    else buckets.tidakEfektifTidakEfisien++;
  });

  // ── Capaian NCA vs Target (METRIK TERPISAH dari matrix Efektif/Efisien di
  // atas) — bandingin metrik "NCA" mentah (dari file NCA) ke target per bulan
  // berdasarkan masa kerja (3 tingkat: <1 bulan=75, 1-<3 bulan=120, ≥3 bulan=
  // 150 — SEMUA tingkat udah punya target pasti, jadi SEMUA promotor dinilai,
  // nggak ada lagi kategori "Baru Bergabung" khusus buat metrik ini).
  const capaianNCA = { tercapai: 0, belumTercapai: 0 };
  const listTercapai = [];
  const listBelum = [];
  let totalDinilaiNCA = 0;
  perPerson.forEach((e) => {
    const p = e.pencapaian;
    if (!p || p.ncaNCA == null || e.tenureMonths == null) return;
    const target = getTargetNCA(e.tenureMonths);
    if (target == null) return;
    totalDinilaiNCA++;
    const item = { id: e.id, name: e.name || e.id, sub: [e.cluster, e.region].filter(Boolean).join(" · "), player: e.outletPlayer, value: p.ncaNCA, target, ratio: p.ncaNCA / target, gar: p.ncaGAR, nca: p.ncaNCA, fresh: p.ncaFresh, good: p.ncaGoodSRC, bad: p.ncaBadSRC, unid: p.ncaUnidentified, tenure: e.tenureMonths, garRows: p.garRows, promotorType: e.promotorType };
    if (p.ncaNCA >= target) { capaianNCA.tercapai++; listTercapai.push(item); }
    else { capaianNCA.belumTercapai++; listBelum.push(item); }
  });
  // Top 3: Tercapai = capaian tertinggi; Belum Tercapai = paling jauh di bawah target.
  const topTercapai = listTercapai.sort((a, b) => b.ratio - a.ratio || b.value - a.value).slice(0, 3);
  const topBelum = listBelum.sort((a, b) => a.ratio - b.ratio || a.value - b.value).slice(0, 3);

  return { totalDinilai, buckets, totalDinilaiNCA, capaianNCA, topTercapai, topBelum };
}

// Aktivitas Lapangan vs GAR — beda lagi dari 2 metrik di atas: ini nge-cross-
// reference SEBERAPA SERING promotor kerja (jumlah hari aktif — ada kejadian
// Timestamp/Absensi apa saja, sepanjang periode data yang di-upload) dengan
// SEBERAPA BESAR hasil GAR-nya (dari NCA, Bulan Berjalan). Tujuannya: nemuin
// promotor yang rajin kerja tapi hasilnya kurang (sinyal salah penempatan
// lokasi), atau sebaliknya. Ambang batasnya BEDA buat 2 sisi (sesuai
// keputusan user): Aktivitas pakai angka TETAP 20 hari/bulan (standar umum
// hari kerja — 5 hari x 4 minggu — sama buat semua orang, karena jumlah hari
// kerja yang tersedia dalam 1 bulan nggak berubah-ubah sesuai masa kerja).
// GAR tetap pakai target NCA sesuai masa kerja (75/120/150), karena itu
// target penjualan yang emang wajar beda per level pengalaman.
const AKTIVITAS_TINGGI_THRESHOLD_HARI = 20;
function computeAktivitasVsGAR(timestampResult, absensiResult) {
  const allRows = [...(timestampResult?.all || []), ...(absensiResult?.all || [])];
  const perPerson = new Map();
  allRows.forEach((r) => {
    if (!r.employee_id) return;
    const existing = perPerson.get(r.employee_id) || { tenureMonths: null, ncaGAR: null, activeDays: new Set(), id: r.employee_id, name: null, region: null, cluster: null, outletPlayer: null, promotorType: null };
    if (!existing.outletPlayer && r.outletPlayer) existing.outletPlayer = r.outletPlayer;
    if (!existing.promotorType && r.promotorType) existing.promotorType = r.promotorType;
    if (!existing.name && r.employee_name && r.employee_name !== "-") existing.name = r.employee_name;
    if (!existing.region && r.region && r.region !== "-") existing.region = r.region;
    if (!existing.cluster && r.cluster && r.cluster !== "-") existing.cluster = r.cluster;
    if (existing.tenureMonths == null && r.tenureMonths != null) existing.tenureMonths = r.tenureMonths;
    if (existing.ncaGAR == null && r.pencapaian && r.pencapaian.ncaGAR != null) { existing.ncaGAR = r.pencapaian.ncaGAR; existing.p = r.pencapaian; }
    if (r.date) existing.activeDays.add(r.date);
    perPerson.set(r.employee_id, existing);
  });

  const buckets = { aktivitasTinggiGarTinggi: 0, aktivitasTinggiGarRendah: 0, aktivitasRendahGarTinggi: 0, aktivitasRendahGarRendah: 0 };
  const lists = { aktivitasTinggiGarTinggi: [], aktivitasTinggiGarRendah: [], aktivitasRendahGarTinggi: [], aktivitasRendahGarRendah: [] };
  let totalDinilai = 0;

  perPerson.forEach((e) => {
    if (e.ncaGAR == null || e.tenureMonths == null) return;
    const garTarget = getTargetNCA(e.tenureMonths);
    if (garTarget == null) return;
    totalDinilai++;
    const aktivitasTinggi = e.activeDays.size >= AKTIVITAS_TINGGI_THRESHOLD_HARI;
    const garTinggi = e.ncaGAR >= garTarget;
    const item = { id: e.id, name: e.name || e.id, sub: [e.cluster, e.region].filter(Boolean).join(" · "), player: e.outletPlayer, value: e.ncaGAR, target: garTarget, days: e.activeDays.size, ratio: e.ncaGAR / garTarget, gar: e.ncaGAR, nca: e.p?.ncaNCA, fresh: e.p?.ncaFresh, good: e.p?.ncaGoodSRC, bad: e.p?.ncaBadSRC, unid: e.p?.ncaUnidentified, tenure: e.tenureMonths, garRows: e.p?.garRows, promotorType: e.promotorType };
    const key = aktivitasTinggi
      ? (garTinggi ? "aktivitasTinggiGarTinggi" : "aktivitasTinggiGarRendah")
      : (garTinggi ? "aktivitasRendahGarTinggi" : "aktivitasRendahGarRendah");
    buckets[key]++;
    lists[key].push(item);
  });

  // Top 3 per kotak: yang GAR-nya Tinggi = GAR tertinggi; yang GAR-nya Rendah = paling jauh di bawah target.
  const tops = {};
  Object.keys(lists).forEach((k) => {
    const high = k.endsWith("GarTinggi");
    tops[k] = lists[k].sort((a, b) => (high ? b.ratio - a.ratio : a.ratio - b.ratio) || (high ? b.days - a.days : a.days - b.days)).slice(0, 3);
  });

  return { totalDinilai, buckets, tops };
}

// Ringkasan angka-angka Overview, dihitung ULANG di sini (independen dari
// OverviewBanner) — dipakai khusus buat fitur "Export ke PPT", biar nggak
// perlu prop-drilling nilai internal OverviewBanner ke DashboardPage.
function computeExportSummary(timestampResult, absensiResult) {
  const tsIds = timestampResult?.coverage.employeeIds || new Set();
  const abIds = absensiResult?.coverage.employeeIds || new Set();
  const totalPromotorAll = new Set([...tsIds, ...abIds]).size;
  const timestampPromotorAll = tsIds.size;
  const absensiPromotorAll = abIds.size;

  const combinedFlagged = [
    ...(timestampResult?.flagged || []).map((r) => ({ ...r, _source: "Timestamp" })),
    ...(absensiResult?.flagged || []).map((r) => ({ ...r, _source: "Absensi" })),
  ];
  const allRecords = [
    ...(timestampResult?.all || []).map((r) => ({ ...r, _source: "Timestamp" })),
    ...(absensiResult?.all || []).map((r) => ({ ...r, _source: "Absensi" })),
  ];
  const inStore = new Set(allRecords.filter((r) => r.promotorType === "In Store Promotor").map((r) => r.employee_id).filter(Boolean)).size;
  const outStore = new Set(allRecords.filter((r) => r.promotorType === "Out Store Promotor").map((r) => r.employee_id).filter(Boolean)).size;

  const ANOMALI_MIN_COUNT = 3;
  const flaggedCountByEmployee = new Map();
  combinedFlagged.forEach((r) => {
    if (!r.employee_id) return;
    flaggedCountByEmployee.set(r.employee_id, (flaggedCountByEmployee.get(r.employee_id) || 0) + 1);
  });
  const anomaliQualifiedIds = new Set(
    [...flaggedCountByEmployee.entries()].filter(([, count]) => count >= ANOMALI_MIN_COUNT).map(([id]) => id)
  );
  const anomaliInStoreCount = new Set(combinedFlagged.filter((r) => r.promotorType === "In Store Promotor" && anomaliQualifiedIds.has(r.employee_id)).map((r) => r.employee_id)).size;
  const anomaliOutStoreCount = new Set(combinedFlagged.filter((r) => r.promotorType === "Out Store Promotor" && anomaliQualifiedIds.has(r.employee_id)).map((r) => r.employee_id)).size;
  const pctIn = inStore ? (anomaliInStoreCount / inStore) * 100 : 0;
  const pctOut = outStore ? (anomaliOutStoreCount / outStore) * 100 : 0;

  // Zona Waktu — Selalu Not Comply (sama persis logic-nya kayak OverviewBanner)
  const zonePattern = new Map();
  (timestampResult?.all || []).forEach((v) => {
    if (!v.employee_id) return;
    const e = zonePattern.get(v.employee_id) || { totalDays: 0, complyDays: 0 };
    e.totalDays++;
    if (!v.zoneNotCompliant) e.complyDays++;
    zonePattern.set(v.employee_id, e);
  });
  let zoneNotComplyCount = 0;
  zonePattern.forEach((e) => {
    const pct = e.totalDays ? e.complyDays / e.totalDays : 0;
    if (pct < 0.5) zoneNotComplyCount++;
  });

  const tsTokoNA = new Set((timestampResult?.flagged || []).filter((v) => v.noOutletData).map((v) => v.rawOutletCode).filter(Boolean));
  const abTokoNA = new Set((absensiResult?.flagged || []).filter((s) => s.noOutletData).map((s) => s.rawOutletCode).filter(Boolean));
  const tokoNACount = new Set([...tsTokoNA, ...abTokoNA]).size;
  const totalTokoCount = new Set([
    ...(timestampResult?.all || []).map((v) => v.rawOutletCode),
    ...(absensiResult?.all || []).map((s) => s.rawOutletCode),
  ].filter(Boolean)).size;

  const durasiCount = new Set((absensiResult?.flagged || []).filter((s) => s.durationIssue).map((s) => s.employee_id).filter(Boolean)).size;

  return {
    totalPromotorAll, timestampPromotorAll, absensiPromotorAll, inStore, outStore,
    anomaliInStoreCount, anomaliOutStoreCount, pctIn, pctOut,
    zoneNotComplyCount, tokoNACount, totalTokoCount, durasiCount,
  };
}

// Versi berdiri sendiri (sama pola kayak computeExportSummary di atas) — nggak
// nyender ke computed/DashboardPage sama sekali, biar nggak ada masalah scope.
// Dipakai khusus buat slide PPT "Data Overview (In/Out Store Promotor)".
function computeCategoryDetailByType(timestampResult, absensiResult, promotorType) {
  // Persis sama logic-nya kayak popup "Total Anomali (Terindikasi)" di dashboard
  // (buildAnomaliDetail/buildCategorySummary) — cuma ngitung dari orang yang UDAH
  // lolos syarat minimal 3 kejadian gabungan (anomaliQualifiedIds), BUKAN dari
  // semua orang di tipe itu. Sebelumnya versi ini ngitung dari populasi penuh,
  // beda dari angka headline di slide yang sama (yang emang dari populasi ≥3) —
  // udah dibenerin biar 1 slide konsisten & sama persis kayak popup dashboard.
  const combinedFlagged = [...(timestampResult?.flagged || []), ...(absensiResult?.flagged || [])];

  const ANOMALI_MIN_COUNT = 3;
  const flaggedCountByEmployee = new Map();
  combinedFlagged.forEach((r) => {
    if (!r.employee_id) return;
    flaggedCountByEmployee.set(r.employee_id, (flaggedCountByEmployee.get(r.employee_id) || 0) + 1);
  });
  const anomaliQualifiedIds = new Set(
    [...flaggedCountByEmployee.entries()].filter(([, count]) => count >= ANOMALI_MIN_COUNT).map(([id]) => id)
  );

  const perPersonMap = new Map();
  combinedFlagged.forEach((r) => {
    if (!r.employee_id || !anomaliQualifiedIds.has(r.employee_id) || r.promotorType !== promotorType) return;
    const entry = perPersonMap.get(r.employee_id) || { zona: 0, gpsNA: 0, durasi: 0 };
    if (r.zoneNotCompliant) entry.zona++;
    if (r.noOutletData) entry.gpsNA++;
    if (r.durationIssue) entry.durasi++;
    perPersonMap.set(r.employee_id, entry);
  });
  const perPerson = [...perPersonMap.values()];
  const totalPeople = perPerson.length;

  const computeCat = (key) => {
    const affected = perPerson.filter((p) => p[key] > 0).length;
    const totalKejadian = perPerson.reduce((sum, p) => sum + p[key], 0);
    return { promotorCount: affected, activityCount: totalKejadian, pct: totalPeople ? (affected / totalPeople) * 100 : null };
  };

  return { zona: computeCat("zona"), gpsNA: computeCat("gpsNA"), durasi: computeCat("durasi") };
}

function InsightsCard({ insights }) {
  if (!insights || insights.length === 0) return null;
  return (
    <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
      <div className="flex items-center gap-1.5 text-[0.6875rem] uppercase tracking-wide text-amber-700 font-semibold mb-3">
        <Lightbulb className="w-3.5 h-3.5" /> Key Insights
      </div>
      <ul className="space-y-1.5">
        {insights.map((txt, i) => (
          <li key={i} className="text-xs text-gray-700 flex gap-2">
            <span className="text-amber-600">&bull;</span>
            <span>{txt}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ───────────────────────── shared UI bits ─────────────────────────

function UploadBox({ onFiles, label, files, onRemove, onClearAll }) {
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef(null);
  const hasFiles = files && files.length > 0;
  // Tandai file yang kemungkinan dobel (nama sama + jumlah baris sama).
  const dupIds = new Set();
  const seen = new Map();
  (files || []).forEach((f) => {
    const k = f.name + "|" + f.rows.length;
    if (seen.has(k)) dupIds.add(f.id); else seen.set(k, f.id);
  });
  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
      onDragLeave={() => setDragOver(false)}
      onDrop={(e) => { e.preventDefault(); setDragOver(false); if (e.dataTransfer.files.length) onFiles(Array.from(e.dataTransfer.files)); }}
      onClick={() => inputRef.current?.click()}
      className={`cursor-pointer rounded-xl border-2 border-dashed p-8 flex flex-col items-center justify-center text-center transition-colors min-w-0 ${
        dragOver ? "border-teal-400 bg-teal-50" : hasFiles ? "border-teal-700 bg-teal-50" : "border-gray-300 bg-gray-50 hover:border-gray-400"
      }`}
    >
      {hasFiles ? (
        <>
          <CheckCircle2 className="w-6 h-6 text-teal-700 mb-2" />
          <p className="text-teal-700 text-sm font-medium">{files.length} file terupload</p>
          <ul className="mt-2 w-full max-w-md space-y-1 text-left" onClick={(e) => e.stopPropagation()}>
            {files.map((f) => (
              <li key={f.id} className="flex items-center justify-between gap-2 bg-white border border-teal-100 rounded-lg px-2.5 py-1.5 text-xs">
                <span className="min-w-0 truncate text-gray-700">
                  {f.name} <span className="text-gray-400">· {f.rows.length.toLocaleString("id-ID")} baris</span>
                  {dupIds.has(f.id) && <span className="ml-1.5 px-1 rounded bg-amber-100 text-amber-700 text-[0.625rem] font-semibold">kemungkinan dobel</span>}
                </span>
                <button type="button" onClick={() => onRemove(f.id)} title="Hapus file ini"
                  className="shrink-0 text-gray-400 hover:text-red-600 font-bold px-1.5">✕</button>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex items-center gap-3 text-[0.6875rem]" onClick={(e) => e.stopPropagation()}>
            <span className="text-gray-400">Klik area ini atau drop lagi untuk tambah file</span>
            <button type="button" onClick={onClearAll} className="text-red-600 hover:text-red-800 font-medium">Hapus semua</button>
          </div>
        </>
      ) : (
        <>
          <Upload className="w-6 h-6 text-gray-500 mb-2" />
          <p className="text-gray-700 text-sm font-medium">{label}</p>
          <p className="text-gray-500 text-xs mt-1">CSV/XLSX/JSON/NDJSON, bisa pilih banyak file sekaligus</p>
        </>
      )}
      <input ref={inputRef} type="file" accept=".csv,.xlsx,.xls,.json,.ndjson" multiple className="hidden"
        onChange={(e) => {
          const picked = e.target.files && e.target.files.length ? Array.from(e.target.files) : [];
          e.target.value = ""; // biar file yang sama bisa dipilih lagi setelah dihapus
          if (picked.length) onFiles(picked);
        }} />
    </div>
  );
}

function StatCard({ icon: Icon, label, value, tone, onClick, subtitle, unit, exportRows, exportColumns, exportFilename }) {
  const tones = {
    teal: "text-teal-700 bg-teal-100",
    amber: "text-amber-700 bg-amber-100",
    pink: "text-pink-700 bg-pink-100",
    indigo: "text-indigo-700 bg-indigo-100",
    red: "text-red-700 bg-red-100",
  };
  return (
    <div
      className={`relative text-left bg-white border border-gray-200 rounded-xl p-3 flex items-center gap-2.5 w-full h-full transition-colors ${
        onClick ? "hover:border-gray-400 hover:bg-gray-100" : ""
      }`}
    >
      <button type="button" onClick={onClick} disabled={!onClick} className={`flex items-center gap-2.5 flex-1 min-w-0 text-left ${onClick ? "cursor-pointer" : "cursor-default"}`}>
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${tones[tone]}`}>
          <Icon className="w-3.5 h-3.5" />
        </div>
        <div className="min-w-0">
          <div className="text-base font-bold text-gray-900 leading-none">{value.toLocaleString("id-ID")}{unit ? ` ${unit}` : ""}</div>
          <div className="text-[0.625rem] text-gray-700 mt-1 truncate">{label}{subtitle ? ` • ${subtitle}` : ""}</div>
        </div>
      </button>
      {exportRows && (
        <ExportButton small onClick={() => exportRowsToXlsx(exportRows, exportFilename || "export", exportColumns)} />
      )}
    </div>
  );
}

function Panel({ title, height, children, exportData, exportFilename }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-3.5 h-full flex flex-col">
      <div className="flex items-center justify-between mb-2">
        <div className="text-[0.6875rem] text-gray-500">{title}</div>
        {exportData && exportData.length > 0 && (
          <ExportButton small onClick={() => exportRowsToXlsx(exportData, exportFilename || "chart-data")} />
        )}
      </div>
      <div style={{ height }}>{children}</div>
    </div>
  );
}

function FlaggedTable({ rows, columns, exportFilename }) {
  const [open, setOpen] = useState(false);
  const shown = open ? rows.slice(0, 200) : rows.slice(0, 8);
  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden w-full min-w-0 h-full flex flex-col">
      {rows.length > 0 && (
        <div className="flex justify-end px-2.5 pt-2">
          <ExportButton small onClick={() => exportRowsToXlsx(rows, exportFilename || "detail", columns)} />
        </div>
      )}
      <div className="overflow-x-auto w-full">
        <table className="w-full text-[0.6875rem]">
          <thead>
            <tr className="border-b border-gray-200 text-gray-500">
              {columns.map((c) => <th key={c.key} className="text-left px-2.5 py-2 font-medium whitespace-nowrap">{c.label}</th>)}
            </tr>
          </thead>
          <tbody>
            {shown.map((r, i) => (
              <tr key={i} className="border-b border-gray-200/60 text-gray-700">
                {columns.map((c) => (
                  <td key={c.key} className="px-2.5 py-2 whitespace-nowrap">{c.render ? c.render(r) : r[c.key]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {rows.length > 8 && (
        <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-center gap-1 py-2 text-xs text-gray-500 hover:bg-gray-100 border-t border-gray-200 mt-auto">
          {open ? <>Tutup <ChevronUp className="w-3 h-3" /></> : <>Lihat semua ({rows.length}) <ChevronDown className="w-3 h-3" /></>}
        </button>
      )}
    </div>
  );
}

function Leaderboard({ title, data, tone, onItemClick, exportFilename }) {
  const tones = { teal: "text-teal-700", indigo: "text-indigo-700" };
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-3.5 h-full">
      <div className="flex items-center justify-between mb-2.5">
        <div className="flex items-center gap-1.5 text-[0.6875rem] text-gray-500">
          <Trophy className="w-3.5 h-3.5" /> {title}
        </div>
        {data.length > 0 && (
          <ExportButton small onClick={() => exportRowsToXlsx(data, exportFilename || "leaderboard")} />
        )}
      </div>
      {data.length === 0 ? (
        <div className="text-xs text-gray-400">Tidak ada anomali</div>
      ) : (
        <div className="space-y-2">
          {data.map((d, i) => (
            <button
              type="button"
              key={i}
              onClick={() => onItemClick && onItemClick(d)}
              className="w-full flex items-center justify-between text-xs text-left hover:bg-gray-100 rounded px-1 -mx-1 py-0.5"
            >
              <span className="text-gray-700 truncate pr-2 min-w-0">
                {i + 1}. {d.name}
                {d.role && <span className="text-gray-500"> — {d.role}</span>}
                {(d.region || d.cluster) && (
                  <span className="text-gray-400"> ({[d.region, d.cluster].filter(Boolean).join(" / ")})</span>
                )}
              </span>
              <span className={`font-semibold ${tones[tone]} flex-shrink-0`}>{d.count}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ───────────────────────── Glossary ─────────────────────────

function GlossaryModal({ open, onClose }) {
  if (!open) return null;
  const Section = ({ title, children }) => (
    <div className="mb-5">
      <div className="text-sm font-bold text-gray-900 mb-1.5">{title}</div>
      <div className="text-[0.8125rem] text-gray-700 leading-relaxed space-y-2">{children}</div>
    </div>
  );
  const Term = ({ name, children }) => (
    <div>
      <span className="font-semibold text-gray-900">{name}</span> — {children}
    </div>
  );
  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-white border border-gray-300 rounded-xl w-full max-w-2xl max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
          <div className="text-sm font-semibold text-gray-900">📖 Kamus Istilah Dashboard</div>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="overflow-y-auto px-4 py-4">

          <Section title="Sumber Data">
            <Term name="Timestamp (Journey)">data check-in lapangan, bisa beberapa kali per hari — dipakai buat ngukur pola kunjungan/zona waktu.</Term>
            <Term name="Absensi (Attendance)">data 1x Check-in + 1x Check-out per shift — dipakai buat ngukur durasi kerja & lokasi awal/akhir shift.</Term>
          </Section>

          <Section title="Tipe Promotor">
            <Term name="In Store Promotor">promotor yang kerja di dalam toko/outlet.</Term>
            <Term name="Out Store Promotor">promotor yang kerja di luar toko (lapangan/kanvasing).</Term>
          </Section>

          <Section title="6 Kategori Anomali">
            <Term name="1. Zona Waktu (< 3)">
              Tiap check-in Timestamp dikelompokkan ke 1 dari 5 zona jam (Pagi 07–10, Siang 11–14, Sore 15–18, Malam 1 19–22, Malam 2 23–00).
              <b> Comply</b> per hari = tercapai minimal 3 zona BERTURUT-TURUT tanpa lompat (boleh mulai dari zona mana saja). Contoh: Pagi+Siang+Sore lolos, tapi Pagi+Sore+Malam 1 GAGAL (lompat Siang) walau sama-sama 3 zona berbeda. Kategori ini murni soal pola waktu — jarak GPS tidak jadi parameter.
              Per orang diklasifikasi berdasarkan persentase hari comply: <i>Comply</i> (≥50% hari kerjanya comply) / <i>Not Comply</i> (&lt;50%).
            </Term>
            <Term name="2. GPS Identik">
              2+ check-in Timestamp di hari yang sama dengan koordinat lat/lon PERSIS SAMA (exact match, tanpa pembulatan).
            </Term>
            <Term name="3. GPS Jauh dari Toko">
              Jarak Haversine dari check-in (Timestamp) atau check-in/check-out (Absensi) ke koordinat Outlet, dibanding threshold GPS (m) yang bisa diatur.
              Koordinat Outlet didapat dari rantai Employee → Sales Code → OM → Outlet Code → Outlet Master.
              <b> Khusus Out Store Promotor: kategori ini tidak ditampilkan di breakdown Total Anomali.</b>
            </Term>
            <Term name="4. GPS Toko N/A">
              Rantai pencarian koordinat toko (lihat #3) GAGAL — bukan berarti GPS-nya jauh, datanya memang belum lengkap.
              Dihitung sebagai jumlah TOKO unik, bukan jumlah promotor.
            </Term>
            <Term name="5. Status Non-Active">
              HANYA di-flag kalau tanggal aktivitas &gt; End Date (resign) — dibuktikan lewat data. Kalau End Date tidak tersedia, TIDAK di-flag.
            </Term>
            <Term name="6. Durasi Bermasalah">
              Durasi = jam Check-out − jam Check-in (Absensi). Di-flag kalau salah satu dari 3 kondisi ini kena:
              <ul className="list-disc list-inside ml-2 mt-1">
                <li><b>Pendek</b>: durasi &lt; threshold "Pendek (jam)" — default 4 jam</li>
                <li><b>Panjang</b>: durasi &gt; threshold "Panjang (jam)" — default 14 jam</li>
                <li><b>No-Checkout</b>: jam Check-out kosong</li>
              </ul>
            </Term>
          </Section>

          <Section title="Total Anomali (Terindikasi)">
            <div>Promotor dengan <b>minimal 3 kejadian anomali</b>, gabungan dari ke-6 kategori di atas &amp; kedua sumber data.</div>
            <div>Kenapa 3, bukan 1: kalau cuma butuh 1 kejadian, hampir semua orang bakal kena di periode data yang panjang (1x kesenggol itu wajar). Threshold 3 lebih tajam — cuma nangkep pola berulang.</div>
          </Section>

          <Section title="Proxy Efisiensi & Efektivitas Lapangan">
            <div className="bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 text-[0.75rem] text-amber-800">
              ⚠ Ini <b>BUKAN</b> efektivitas penjualan/pencapaian — data target &amp; realisasi belum tersedia. Ini cuma <i>proxy</i> (pendekatan sementara) dari pola kerja yang tercatat.
            </div>
            <Term name="Efektivitas (Tingkat Kehadiran)">
              hari-kerja yang BENERAN tercatat aktivitas ÷ panjang periode data. Ngukur seberapa konsisten seseorang/kelompok punya jejak aktivitas selama periode data — bukan soal "hadir resmi" (itu urusan HR terpisah).
            </Term>
            <Term name="Efisiensi (Kepatuhan Pola Kerja)">
              dari hari-kerja yang TERCATAT (bukan dari total periode), berapa persen yang polanya sesuai standar — Zona Waktu comply utk Timestamp, durasi wajar (bukan Durasi Bermasalah) utk Absensi.
            </Term>
            <div>Dihitung di 2 level, formula SAMA PERSIS, cuma pembaginya beda:</div>
            <ul className="list-disc list-inside ml-2">
              <li><b>Per tipe</b> (In Store/Out Store, gabungan semua orang di tipe itu) — muncul di kartu "Proxy Efisiensi &amp; Efektivitas Lapangan", bisa diklik buat lihat rata-rata per Region/Cluster.</li>
              <li><b>Per individu</b> (1 orang) — muncul sebagai kolom "Efektivitas (Individu)" &amp; "Efisiensi (Individu)" di tabel detail. Angkanya SAMA di semua baris tanggal milik orang itu (dihitung sekali dari gabungan semua harinya, bukan dihitung ulang per hari — baris detail tanggal/zona/flag tetap data mentah per hari, cuma 2 kolom ini yang nempel angka ringkasan orangnya).</li>
            </ul>
            <div className="text-[0.75rem] text-gray-500">Contoh: periode data 15 hari, seseorang tercatat 12 hari (9 di antaranya polanya sesuai standar) → Efektivitas = 12/15 = 80%, Efisiensi = 9/12 = 75%.</div>
          </Section>

          <Section title="Selisih Cakupan: Timestamp & Absensi vs Total Promotor">
            <Term name="Selisih total Timestamp">jumlah karyawan yang HANYA ada di Absensi (tidak tercatat di Timestamp).</Term>
            <Term name="Selisih total Absensi">jumlah karyawan yang HANYA ada di Timestamp (tidak tercatat di Absensi).</Term>
          </Section>

          <Section title="Struktur Wilayah">
            <Term name="Region">wilayah besar (contoh: BALI NUSRA). Dropdown filter cuma nampilin nilai HURUF BESAR SEMUA — varian typo/tidak konsisten otomatis disaring.</Term>
            <Term name="Cluster">sub-wilayah di dalam 1 Region.</Term>
          </Section>

          <Section title="Data Kepegawaian">
            <Term name="Join Date & Masa Kerja">
              diambil dari file DOP. Masa Kerja (dalam bulan) dihitung otomatis dari Join Date sampai tanggal record itu sendiri — muncul sebagai kolom di tabel detail.
            </Term>
            <Term name="Status Terminate/Resign/Non-Active">
              karyawan dengan status ini di-exclude TOTAL dari seluruh analisis (bukan cuma disembunyiin dari tampilan) — nggak akan muncul di manapun di dashboard. Status yang kosong/nggak jelas TETAP diikutin (nggak otomatis dianggap terminate).
            </Term>
          </Section>

          <Section title="Efektivitas & Efisiensi Pencapaian (Data Tagging & NCA)">
            <div className="bg-teal-50 border border-teal-200 rounded-lg px-3 py-2 text-[0.75rem] text-teal-800">
              Beda dari section "Proxy" — ini berbasis data pencapaian AKTUAL (Tagging &amp; NCA), bukan pola kerja. Cuma promotor yang punya DUA-DUANYA data (Tagging &amp; NCA lengkap) yang dinilai.
            </div>
            <Term name="Efektif">
              pencapaian Total (Bulan Berjalan, dari Tagging) mencapai target 150/bulan. Berlaku buat promotor dengan masa kerja ≥3 bulan — yang &lt;3 bulan masuk kategori terpisah "Baru Bergabung" (target formula buat kelompok ini belum final, jadi nggak dipaksa angka pasti).
            </Term>
            <Term name="Efisien">
              skor gabungan dari 2 rasio kualitas (NCA): (1) NCA/GAR — seberapa banyak GAR yang berhasil jadi registrasi berkualitas; (2) Good SRC/(Good SRC+Bad SRC+Unidentified Imei) — proporsi sumber registrasi yang baik. Skor rata-rata dari 2 rasio itu ≥50% = Efisien.
            </Term>
            <div>4 kombinasi status: Efektif &amp; Efisien (pertahankan, jadi acuan), Efektif tapi Tidak Efisien (perbaiki kualitas registrasi), Tidak Efektif tapi Efisien (tingkatkan volume/intensitas), Tidak Efektif &amp; Tidak Efisien (perlu pembinaan menyeluruh) — masing-masing dengan rekomendasi tindak lanjut yang tampil otomatis di dashboard.</div>
            <Term name="Capaian NCA vs Target (metrik terpisah)">
              metrik "NCA" mentah (dari file NCA, BUKAN "Pencapaian" dari Tagging) dibandingkan target per bulan berdasarkan masa kerja: &lt;1 bulan = 75, 1–&lt;3 bulan = 120, ≥3 bulan = 150. Semua tingkat masa kerja sudah punya target pasti, jadi SEMUA promotor dinilai (nggak ada pengecualian "Baru Bergabung" buat metrik ini). Muncul juga sebagai kolom "Target NCA/Bulan" di tabel detail.
            </Term>
            <Term name="Aktivitas Lapangan vs GAR (metrik terpisah)">
              cross-reference seberapa sering promotor tercatat aktif (jumlah hari ada kejadian Timestamp/Absensi, sepanjang periode data yang di-upload) dengan hasil GAR (dari NCA, Bulan Berjalan) — buat nemuin promotor yang rajin kerja tapi hasil kurang (sinyal kemungkinan salah penempatan lokasi), atau sebaliknya. Aktivitas Tinggi = kerja ≥20 hari/bulan (angka tetap, standar umum hari kerja). GAR Tinggi = memenuhi target NCA sesuai masa kerja (75/120/150) — beda skala dari Aktivitas dengan sengaja, karena jumlah hari kerja tersedia dalam 1 bulan nggak berubah sesuai masa kerja, sedangkan target penjualan wajar beda per level pengalaman.
            </Term>
          </Section>

          <Section title="Export ke PPT">
            <div>Tombol di pojok kanan atas halaman dashboard — generate deck ringkasan 11 slide (metodologi &amp; parameter, data overview per tipe, Proxy Efisiensi &amp; Efektivitas per tipe, insight otomatis, kesimpulan &amp; rekomendasi) langsung dari data yang lagi di-load, pakai identitas brand kantor (logo &amp; warna resmi). Semua angka di deck dihitung otomatis dari data live — bukan diketik manual.</div>
          </Section>

          <Section title="Catatan">
            <div>Semua anomali di dashboard ini adalah titik awal investigasi, bukan vonis final. Perlu verifikasi manual sebelum jadi dasar keputusan.</div>
          </Section>

        </div>
      </div>
    </div>
  );
}

// ───────────────────────── Region -> Cluster drill-down ─────────────────────────

function RegionDrillModal({ open, title, rows, onClose, onDrillToCluster }) {
  const [expandedRegion, setExpandedRegion] = useState(null);

  const grouped = useMemo(() => {
    if (!rows) return [];
    const byRegion = new Map();
    rows.forEach((r) => {
      const region = r.region || "-";
      const cluster = r.cluster || "-";
      if (!byRegion.has(region)) byRegion.set(region, { people: new Set(), clusters: new Map() });
      const entry = byRegion.get(region);
      entry.people.add(r.employee_id);
      if (!entry.clusters.has(cluster)) entry.clusters.set(cluster, new Set());
      entry.clusters.get(cluster).add(r.employee_id);
    });
    return [...byRegion.entries()]
      .map(([region, data]) => ({
        region,
        count: data.people.size,
        clusters: [...data.clusters.entries()]
          .map(([cluster, ids]) => ({ cluster, count: ids.size }))
          .sort((a, b) => b.count - a.count),
      }))
      .sort((a, b) => b.count - a.count);
  }, [rows]);

  React.useEffect(() => { setExpandedRegion(null); }, [open, rows]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black/70 z-[60] flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-white border border-gray-300 rounded-xl w-full max-w-lg max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
          <div className="text-sm font-semibold text-gray-900">{title}</div>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="overflow-y-auto px-2 py-2">
          {grouped.length === 0 && <div className="text-sm text-gray-400 text-center py-8">Tidak ada data</div>}
          {grouped.map((g) => (
            <div key={g.region} className="mb-1">
              <button
                onClick={() => setExpandedRegion(expandedRegion === g.region ? null : g.region)}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-gray-50 text-left"
              >
                <span className="text-sm font-medium text-gray-800">{g.region}</span>
                <span className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-teal-700">{g.count.toLocaleString("id-ID")} promotor</span>
                  {expandedRegion === g.region ? <ChevronUp className="w-3.5 h-3.5 text-gray-400" /> : <ChevronDown className="w-3.5 h-3.5 text-gray-400" />}
                </span>
              </button>
              {expandedRegion === g.region && (
                <div className="pl-4 pb-1">
                  {g.clusters.map((c) => (
                    <button
                      key={c.cluster}
                      onClick={() => onDrillToCluster(g.region, c.cluster)}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-teal-50 text-left"
                    >
                      <span className="text-[0.8125rem] text-gray-600">{c.cluster}</span>
                      <span className="text-[0.8125rem] font-medium text-gray-700">{c.count.toLocaleString("id-ID")} promotor</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Gabungin metrik individu (Efektivitas/Efisiensi) per orang dari sumber
// Timestamp & Absensi jadi 1 angka per orang (rata-rata dari sumber yang ada)
// — persis rumus yang sama dipakai di section Proxy tingkat tipe.
function buildPersonMetrics(tsRows, abRows) {
  const map = new Map();
  (tsRows || []).forEach((r) => {
    if (!r.employee_id) return;
    if (!map.has(r.employee_id)) map.set(r.employee_id, {});
    const e = map.get(r.employee_id);
    if (!e.region) e.region = r.region;
    if (!e.cluster) e.cluster = r.cluster;
    e.tsAtt = r.individualAttendanceRate;
    e.tsComp = r.individualComplianceRate;
  });
  (abRows || []).forEach((r) => {
    if (!r.employee_id) return;
    if (!map.has(r.employee_id)) map.set(r.employee_id, {});
    const e = map.get(r.employee_id);
    if (!e.region) e.region = r.region;
    if (!e.cluster) e.cluster = r.cluster;
    e.abAtt = r.individualAttendanceRate;
    e.abComp = r.individualComplianceRate;
  });
  const result = [];
  map.forEach((e, id) => {
    const attVals = [e.tsAtt, e.abAtt].filter((v) => v != null);
    const compVals = [e.tsComp, e.abComp].filter((v) => v != null);
    result.push({
      employee_id: id,
      region: e.region || "-",
      cluster: e.cluster || "-",
      efektivitas: attVals.length ? attVals.reduce((a, b) => a + b, 0) / attVals.length : null,
      efisiensi: compVals.length ? compVals.reduce((a, b) => a + b, 0) / compVals.length : null,
    });
  });
  return result;
}

function EfficiencyDrillModal({ open, title, personRows, onClose }) {
  const [expandedRegion, setExpandedRegion] = useState(null);

  const avg = (arr, key) => {
    const vals = arr.map((p) => p[key]).filter((v) => v != null);
    return vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null;
  };
  const fmtPct = (v) => (v == null ? "-" : v.toFixed(1).replace(".", ",") + "%");

  const grouped = useMemo(() => {
    if (!personRows) return [];
    const byRegion = new Map();
    personRows.forEach((p) => {
      const region = p.region || "-";
      const cluster = p.cluster || "-";
      if (!byRegion.has(region)) byRegion.set(region, { people: [], clusters: new Map() });
      const entry = byRegion.get(region);
      entry.people.push(p);
      if (!entry.clusters.has(cluster)) entry.clusters.set(cluster, []);
      entry.clusters.get(cluster).push(p);
    });
    return [...byRegion.entries()]
      .map(([region, data]) => ({
        region,
        count: data.people.length,
        efektivitas: avg(data.people, "efektivitas"),
        efisiensi: avg(data.people, "efisiensi"),
        clusters: [...data.clusters.entries()]
          .map(([cluster, arr]) => ({
            cluster, count: arr.length,
            efektivitas: avg(arr, "efektivitas"),
            efisiensi: avg(arr, "efisiensi"),
          }))
          .sort((a, b) => b.count - a.count),
      }))
      .sort((a, b) => b.count - a.count);
  }, [personRows]);

  React.useEffect(() => { setExpandedRegion(null); }, [open, personRows]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black/70 z-[60] flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-white border border-gray-300 rounded-xl w-full max-w-lg max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
          <div className="text-sm font-semibold text-gray-900">{title}</div>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="overflow-y-auto px-3 py-3">
          {grouped.length === 0 && <div className="text-sm text-gray-400 text-center py-8">Tidak ada data</div>}
          {grouped.map((g) => (
            <div key={g.region} className="mb-2 border border-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => setExpandedRegion(expandedRegion === g.region ? null : g.region)}
                className="w-full text-left hover:bg-gray-50"
              >
                <div className="flex items-center justify-between px-3 pt-2.5">
                  <span className="text-sm font-semibold text-gray-900">{g.region}</span>
                  <span className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">{g.count.toLocaleString("id-ID")} promotor</span>
                    {expandedRegion === g.region ? <ChevronUp className="w-3.5 h-3.5 text-gray-400" /> : <ChevronDown className="w-3.5 h-3.5 text-gray-400" />}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 px-3 py-2.5">
                  <div className="bg-indigo-50 rounded-md px-2.5 py-1.5">
                    <div className="text-[0.625rem] text-indigo-500 font-medium">Efektivitas</div>
                    <div className="text-base font-bold text-indigo-700">{fmtPct(g.efektivitas)}</div>
                  </div>
                  <div className="bg-teal-50 rounded-md px-2.5 py-1.5">
                    <div className="text-[0.625rem] text-teal-600 font-medium">Efisiensi</div>
                    <div className="text-base font-bold text-teal-700">{fmtPct(g.efisiensi)}</div>
                  </div>
                </div>
              </button>
              {expandedRegion === g.region && (
                <div className="border-t border-gray-100 divide-y divide-gray-100 bg-gray-50/50">
                  {g.clusters.map((c) => (
                    <div key={c.cluster} className="px-3 py-2">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[0.8125rem] font-medium text-gray-700">{c.cluster}</span>
                        <span className="text-[0.6875rem] text-gray-400">{c.count.toLocaleString("id-ID")} promotor</span>
                      </div>
                      <div className="flex items-center gap-4 text-[0.75rem] text-gray-500">
                        <span>Efektivitas <b className="text-indigo-700">{fmtPct(c.efektivitas)}</b></span>
                        <span>Efisiensi <b className="text-teal-700">{fmtPct(c.efisiensi)}</b></span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const PAGE_SIZE = 10;

function DetailModal({ detail, onClose }) {
  const [page, setPage] = useState(1);
  const [q, setQ] = useState("");
  const [showCek, setShowCek] = useState(false);

  React.useEffect(() => {
    setPage(1);
    setQ("");
    setShowCek(false);
  }, [detail]);

  const filteredRows = useMemo(() => {
    if (!detail) return [];
    let rows = detail.rows;
    if (q.trim()) {
      const needle = q.trim().toLowerCase();
      rows = rows.filter((r) =>
        detail.columns.some((c) => String(c.render ? c.render(r) : (r[c.key] ?? "")).toLowerCase().includes(needle))
      );
    }
    // Default: urut by Nama (A-Z), lalu Tanggal — biar konsisten & gampang dicari,
    // bukan sekadar urutan mentah sesuai file sumber.
    return [...rows].sort((a, b) => {
      const nameA = String(a.employee_name ?? "").toLowerCase();
      const nameB = String(b.employee_name ?? "").toLowerCase();
      if (nameA !== nameB) return nameA < nameB ? -1 : 1;
      const dateA = String(a.date ?? "");
      const dateB = String(b.date ?? "");
      return dateA < dateB ? -1 : dateA > dateB ? 1 : 0;
    });
  }, [detail, q]);

  if (!detail) return null;

  const totalPages = Math.max(1, Math.ceil(filteredRows.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const shown = filteredRows.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-white border border-gray-300 rounded-xl w-full max-w-3xl max-h-[80vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 gap-3">
          <div className="min-w-0">
            <div className="text-sm font-semibold text-gray-900 truncate">{detail.title}</div>
            <div className="text-[0.6875rem] text-gray-500">{filteredRows.length.toLocaleString("id-ID")} baris</div>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            {filteredRows.length > 0 && (
              <ExportButton small onClick={() => exportRowsToXlsx(filteredRows, detail.title, detail.columns)} />
            )}
            <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
        {detail.summary && (
          <div className="px-4 py-3 border-b border-gray-200 bg-gray-50">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2">
              {detail.summary.items.map((it) => (
                <div key={it.label} className="min-w-0">
                  <div className="text-[0.625rem] uppercase tracking-wide text-gray-500">{it.label}</div>
                  {it.clickable ? (
                    <button type="button" onClick={() => setShowCek((v) => !v)} className="text-[0.8125rem] font-semibold text-amber-700 underline decoration-dotted hover:text-amber-900 text-left">
                      {it.value} {showCek ? "▲" : "▼ klik untuk detail"}
                    </button>
                  ) : (
                    <div className="text-[0.8125rem] font-semibold text-gray-900 truncate">{it.value}</div>
                  )}
                </div>
              ))}
            </div>
            {detail.summary.note && !detail.summary.findings && <div className="mt-2 text-[0.6875rem] text-amber-700 bg-amber-50 border border-amber-200 rounded px-2 py-1">{detail.summary.note}</div>}
            {detail.summary.findings && (showCek || true) && (
              <div className="mt-2 text-[0.6875rem] text-amber-900 bg-amber-50 border border-amber-200 rounded px-3 py-2 space-y-2">
                {!showCek ? (
                  <div>{detail.summary.note} <button type="button" className="underline" onClick={() => setShowCek(true)}>Lihat rincian</button></div>
                ) : (
                  detail.summary.findings.map((f, i) => (
                    <div key={i}>
                      <div className="font-semibold">{i + 1}. {f.title}</div>
                      <div>{f.detail}</div>
                      <div className="text-amber-700">Saran: {f.saran}</div>
                    </div>
                  ))
                )}
              </div>
            )}
            <div className="mt-2 text-[0.625rem] text-gray-400">Tabel di bawah = riwayat aktivitas (Absensi & Timestamp) promotor ini.</div>
          </div>
        )}
        {/(Comply|Campuran)/.test(detail.title) && (
          <div className="px-4 py-2 bg-amber-50 border-b border-amber-200 text-[0.6875rem] text-amber-800">
            <ul className="list-disc list-inside space-y-0.5">
              <li>Comply/Not Comply butuh 3 zona berturut-turut tanpa lompat (bukan sekadar 3 zona beda)</li>
              <li>Jarak GPS tidak menjadi parameter perhitungan</li>
            </ul>
          </div>
        )}

        <div className="px-4 pt-3">
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Filter (nama, role, tanggal, ...)"
            className="w-full bg-gray-100 border border-gray-300 rounded-lg px-3 py-1.5 text-xs text-gray-800 placeholder:text-gray-400"
          />
        </div>

        <div className="overflow-auto p-4 flex-1">
          {shown.length === 0 ? (
            <div className="text-xs text-gray-500">Tidak ada data yang cocok.</div>
          ) : (
            <table className="w-full text-[0.6875rem]">
              <thead>
                <tr className="border-b border-gray-200 text-gray-500">
                  {detail.columns.map((c) => <th key={c.key} className="text-left px-2.5 py-2 font-medium whitespace-nowrap">{c.label}</th>)}
                </tr>
              </thead>
              <tbody>
                {shown.map((r, i) => (
                  <tr key={i} className={`border-b border-gray-200/60 ${detail.title.includes("per Kategori") && i < 3 ? "text-red-700 font-semibold" : "text-gray-700"}`}>
                    {detail.columns.map((c) => (
                      <td key={c.key} className="px-2.5 py-2 whitespace-nowrap">{c.render ? c.render(r) : r[c.key]}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-2.5 border-t border-gray-200 text-xs text-gray-500">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={safePage <= 1}
              className="disabled:opacity-30 hover:text-gray-800"
            >
              &lsaquo; Sebelumnya
            </button>
            <span>Halaman {safePage} dari {totalPages}</span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={safePage >= totalPages}
              className="disabled:opacity-30 hover:text-gray-800"
            >
              Selanjutnya &rsaquo;
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ───────────────────────── Upload Page ─────────────────────────

function UploadPage({ files, onFiles, onRemove, onClearAll, onGoDashboard, canGo }) {
  return (
    <div className="space-y-6">
      <div>
        <div className="text-sm font-semibold text-teal-700 mb-2">Upload data hasil merge</div>
        <UploadBox onFiles={onFiles} label="Hasil dari Data Merger (Absensi + Timestamp digabung)" files={files} onRemove={onRemove} onClearAll={onClearAll} />
      </div>
      <button
        onClick={onGoDashboard}
        disabled={!canGo}
        className="w-full flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 disabled:bg-gray-100 disabled:text-gray-400 text-white font-medium py-3 rounded-lg transition-colors"
      >
        Lihat Dashboard <ArrowRight className="w-4 h-4" />
      </button>
      {!canGo && <p className="text-center text-xs text-gray-400">Upload file hasil merge untuk lanjut</p>}
    </div>
  );
}

// ───────────────────────── Overview banner ─────────────────────────

function OverviewBanner({ absensiResult, timestampResult, onDetail }) {
  const [regionDrill, setRegionDrill] = useState(null); // { title, rows } | null

  const absensiTotal = absensiResult?.flagged.length ?? 0;
  const timestampTotal = timestampResult?.flagged.length ?? 0;
  const absensiRate = absensiResult ? ((absensiTotal / absensiResult.total) * 100).toFixed(1) : "-";
  const timestampRate = timestampResult ? ((timestampTotal / timestampResult.total) * 100).toFixed(1) : "-";

  const Num = ({ value, className, onClick, children }) => (
    <button type="button" onClick={onClick} disabled={!onClick} className={`text-left ${onClick ? "hover:opacity-80 cursor-pointer" : "cursor-default"}`}>
      <div className={className}>{value}</div>
      {children}
    </button>
  );

  // Semua perhitungan berat di bawah ini di-bungkus 1 useMemo — dihitung SEKALI
  // tiap kali timestampResult/absensiResult berubah, BUKAN diulang tiap render.
  // Ini krusial buat dataset besar (ratusan ribu baris) — sebelumnya beberapa
  // fungsi (combinedFlagged/allRecords) di-panggil ulang belasan kali per
  // render, masing-masing O(n), yang bikin browser berat/macet.
  const computed = useMemo(() => {
    const tsIds = timestampResult?.coverage.employeeIds || new Set();
    const abIds = absensiResult?.coverage.employeeIds || new Set();
    const totalPromotorAll = new Set([...tsIds, ...abIds]).size;
    const timestampPromotorAll = tsIds.size;
    const absensiPromotorAll = abIds.size;

    const combinedFlagged = [
      ...(timestampResult?.flagged || []).map((r) => ({ ...r, _source: "Timestamp" })),
      ...(absensiResult?.flagged || []).map((r) => ({ ...r, _source: "Absensi" })),
    ];
    const allRecords = [
      ...(timestampResult?.all || []).map((r) => ({ ...r, _source: "Timestamp" })),
      ...(absensiResult?.all || []).map((r) => ({ ...r, _source: "Absensi" })),
    ];

    const inStore = new Set(allRecords.filter((r) => r.promotorType === "In Store Promotor").map((r) => r.employee_id).filter(Boolean)).size;
    const outStore = new Set(allRecords.filter((r) => r.promotorType === "Out Store Promotor").map((r) => r.employee_id).filter(Boolean)).size;

    const onlyInTimestamp = new Set([...tsIds].filter((id) => !abIds.has(id)));
    const onlyInAbsensi = new Set([...abIds].filter((id) => !tsIds.has(id)));

    const ANOMALI_MIN_COUNT = 3;
    const flaggedCountByEmployee = new Map();
    combinedFlagged.forEach((r) => {
      if (!r.employee_id) return;
      flaggedCountByEmployee.set(r.employee_id, (flaggedCountByEmployee.get(r.employee_id) || 0) + 1);
    });
    const anomaliQualifiedIds = new Set(
      [...flaggedCountByEmployee.entries()].filter(([, count]) => count >= ANOMALI_MIN_COUNT).map(([id]) => id)
    );
    const anomaliInStoreCount = new Set(combinedFlagged.filter((r) => r.promotorType === "In Store Promotor" && anomaliQualifiedIds.has(r.employee_id)).map((r) => r.employee_id)).size;
    const anomaliOutStoreCount = new Set(combinedFlagged.filter((r) => r.promotorType === "Out Store Promotor" && anomaliQualifiedIds.has(r.employee_id)).map((r) => r.employee_id)).size;
    const pctIn = inStore ? ((anomaliInStoreCount / inStore) * 100).toFixed(1).replace(".", ",") : "0,0";
    const pctOut = outStore ? ((anomaliOutStoreCount / outStore) * 100).toFixed(1).replace(".", ",") : "0,0";

    // Per-promotor breakdown, dipakai saat klik angka Total Anomali.
    const buildAnomaliDetail = (promotorType) => {
      const map = new Map();
      combinedFlagged.forEach((r) => {
        if (!r.employee_id || !anomaliQualifiedIds.has(r.employee_id) || r.promotorType !== promotorType) return;
        const entry = map.get(r.employee_id) || {
          employee_id: r.employee_id, employee_name: r.employee_name, position: r.position,
          region: r.region, cluster: r.cluster, promotorType: r.promotorType,
          total: 0, zona: 0, gpsIdentik: 0, gpsJauh: 0, gpsNA: 0, status: 0, durasi: 0,
        };
        entry.total++;
        if (r.zoneNotCompliant) entry.zona++;
        if (r.gpsIdentical) entry.gpsIdentik++;
        if (r.farFromStore) entry.gpsJauh++;
        if (r.noOutletData) entry.gpsNA++;
        if (r.statusAnomaly) entry.status++;
        if (r.durationIssue) entry.durasi++;
        map.set(r.employee_id, entry);
      });
      return [...map.values()].sort((a, b) => b.total - a.total);
    };

    const CATEGORY_DEFS = [
      { key: "zona", label: "Zona Waktu (< 3)" },
      { key: "gpsNA", label: "GPS Toko N/A" },
      { key: "durasi", label: "Durasi Bermasalah" },
    ];
    const buildCategorySummary = (promotorType) => {
      const perPerson = buildAnomaliDetail(promotorType);
      const totalPeople = perPerson.length;
      return CATEGORY_DEFS.map((c) => {
        const affected = perPerson.filter((p) => p[c.key] > 0).length;
        const totalKejadian = perPerson.reduce((sum, p) => sum + p[c.key], 0);
        const persen = totalPeople ? ((affected / totalPeople) * 100).toFixed(1).replace(".", ",") : "0,0";
        return { kategori: c.label, jumlahPromotor: affected, persen: `${persen}%`, totalKejadian };
      }).sort((a, b) => b.jumlahPromotor - a.jumlahPromotor);
    };
    const categorySummaryColumns = [
      { key: "kategori", label: "Kategori" },
      { key: "jumlahPromotor", label: "Jumlah Promotor", render: (r) => r.jumlahPromotor.toLocaleString("id-ID") },
      { key: "persen", label: "Persentase" },
      { key: "totalKejadian", label: "Total Kejadian", render: (r) => r.totalKejadian.toLocaleString("id-ID") },
    ];

    // Zona Waktu — klasifikasi promotor Timestamp berdasarkan MAYORITAS hari
    // (bukan lagi "selalu comply setiap hari tanpa kecuali"): >=50% hari-nya
    // comply -> Comply; <50% -> Not Comply.
    const zonePattern = new Map();
    (timestampResult?.all || []).forEach((v) => {
      if (!v.employee_id) return;
      const e = zonePattern.get(v.employee_id) || { totalDays: 0, complyDays: 0 };
      e.totalDays++;
      if (!v.zoneNotCompliant) e.complyDays++;
      zonePattern.set(v.employee_id, e);
    });
    let zoneComplyIds = [], zoneNotComplyIds = [];
    zonePattern.forEach((e, id) => {
      const pct = e.totalDays ? e.complyDays / e.totalDays : 0;
      if (pct >= 0.5) zoneComplyIds.push(id); else zoneNotComplyIds.push(id);
    });
    const zoneAffectedCount = zoneNotComplyIds.length;
    const byZoneIds = (ids) => { const s = new Set(ids); return (timestampResult?.all || []).filter((v) => s.has(v.employee_id)); };

    const gpsIdenticalCount = timestampResult?.gpsIdenticalPeople ?? 0;

    const tsFarIds = new Set((timestampResult?.flagged || []).filter((v) => v.farFromStore).map((v) => v.employee_id).filter(Boolean));
    const abFarIds = new Set((absensiResult?.flagged || []).filter((s) => s.farFromStore).map((s) => s.employee_id).filter(Boolean));
    const gpsFarCombinedCount = new Set([...tsFarIds, ...abFarIds]).size;

    const tsTokoNA = new Set((timestampResult?.flagged || []).filter((v) => v.noOutletData).map((v) => v.rawOutletCode).filter(Boolean));
    const abTokoNA = new Set((absensiResult?.flagged || []).filter((s) => s.noOutletData).map((s) => s.rawOutletCode).filter(Boolean));
    const tokoNACount = new Set([...tsTokoNA, ...abTokoNA]).size;
    const totalTokoCount = new Set([
      ...(timestampResult?.all || []).map((v) => v.rawOutletCode),
      ...(absensiResult?.all || []).map((s) => s.rawOutletCode),
    ].filter(Boolean)).size;

    const tsStatusIds = new Set((timestampResult?.flagged || []).filter((v) => v.statusAnomaly).map((v) => v.employee_id).filter(Boolean));
    const abStatusIds = new Set((absensiResult?.flagged || []).filter((s) => s.statusAnomaly).map((s) => s.employee_id).filter(Boolean));
    const statusCombinedCount = new Set([...tsStatusIds, ...abStatusIds]).size;

    const durasiCount = new Set((absensiResult?.flagged || []).filter((s) => s.durationIssue).map((s) => s.employee_id).filter(Boolean)).size;

    // ── Rincian per Kategori, DIPISAH per tipe promotor (In Store / Out Store) ──
    // biar lebih jelas dibaca — sebelumnya digabung jadi 1 angka combined.
    const zoneNotComplyByType = (promotorType) => {
      const rows = (timestampResult?.all || []).filter((v) => v.promotorType === promotorType);
      const pattern = new Map();
      rows.forEach((v) => {
        if (!v.employee_id) return;
        const e = pattern.get(v.employee_id) || { totalDays: 0, complyDays: 0 };
        e.totalDays++;
        if (!v.zoneNotCompliant) e.complyDays++;
        pattern.set(v.employee_id, e);
      });
      let comply = 0, notComply = 0;
      pattern.forEach((e) => {
        const pct = e.totalDays ? e.complyDays / e.totalDays : 0;
        if (pct >= 0.5) comply++; else notComply++;
      });
      return { notComply, total: comply + notComply };
    };
    // FIX (sebelumnya bug): "GPS Toko N/A" awalnya nyoba ngitung KODE TOKO dari
    // baris yang di-flag noOutletData — padahal baris itu di-flag JUSTRU karena
    // kode tokonya kosong, jadi hasilnya selalu 0 berapa pun kejadian aslinya.
    // Sekarang dihitung per ORANG (employee_id), konsisten sama zoneNotComplyByType/
    // durasiByType di bawah & sama popup "Total Anomali per Kategori".
    const tokoNAByType = (promotorType) => {
      const tsNA = new Set((timestampResult?.flagged || []).filter((v) => v.noOutletData && v.promotorType === promotorType).map((v) => v.employee_id).filter(Boolean));
      const abNA = new Set((absensiResult?.flagged || []).filter((s) => s.noOutletData && s.promotorType === promotorType).map((s) => s.employee_id).filter(Boolean));
      const naCount = new Set([...tsNA, ...abNA]).size;
      const totalToko = new Set([
        ...(timestampResult?.all || []).filter((v) => v.promotorType === promotorType).map((v) => v.employee_id),
        ...(absensiResult?.all || []).filter((s) => s.promotorType === promotorType).map((s) => s.employee_id),
      ].filter(Boolean)).size;
      return { naCount, totalToko };
    };
    const durasiByType = (promotorType) => {
      const count = new Set((absensiResult?.flagged || []).filter((s) => s.durationIssue && s.promotorType === promotorType).map((s) => s.employee_id).filter(Boolean)).size;
      const total = new Set((absensiResult?.all || []).filter((s) => s.promotorType === promotorType).map((s) => s.employee_id).filter(Boolean)).size;
      return { count, total };
    };
    const categoryByType = {
      "In Store Promotor": { zone: zoneNotComplyByType("In Store Promotor"), toko: tokoNAByType("In Store Promotor"), durasi: durasiByType("In Store Promotor") },
      "Out Store Promotor": { zone: zoneNotComplyByType("Out Store Promotor"), toko: tokoNAByType("Out Store Promotor"), durasi: durasiByType("Out Store Promotor") },
    };

    return {
      totalPromotorAll, timestampPromotorAll, absensiPromotorAll,
      combinedFlagged, inStore, outStore, onlyInTimestamp, onlyInAbsensi,
      anomaliInStoreCount, anomaliOutStoreCount, pctIn, pctOut,
      buildCategorySummary, categorySummaryColumns, buildAnomaliDetail,
      zoneComplyIds, zoneNotComplyIds, zoneAffectedCount, byZoneIds,
      gpsIdenticalCount, gpsFarCombinedCount, tokoNACount, totalTokoCount,
      statusCombinedCount, durasiCount, categoryByType,
    };
  }, [timestampResult, absensiResult]);

  const {
    totalPromotorAll, timestampPromotorAll, absensiPromotorAll,
    combinedFlagged, inStore, outStore, onlyInTimestamp, onlyInAbsensi,
    anomaliInStoreCount, anomaliOutStoreCount, pctIn, pctOut,
    buildCategorySummary, categorySummaryColumns, buildAnomaliDetail,
    zoneComplyIds, zoneNotComplyIds, zoneAffectedCount, byZoneIds,
    gpsIdenticalCount, gpsFarCombinedCount, tokoNACount, totalTokoCount,
    statusCombinedCount, durasiCount, categoryByType,
  } = computed;

  const mixedColumns = [
    { key: "_source", label: "Sumber" },
    { key: "date", label: "Tgl", render: (r) => fmtTanggal(r.date) },
    { key: "employee_name", label: "Nama" },
    { key: "region", label: "Region" },
    { key: "cluster", label: "Cluster" },
    { key: "position", label: "Role" },
    { key: "flags", label: "Flag", render: (r) => (r._source === "Timestamp" ? describeFlagsTimestamp(r) : describeFlagsAbsensi(r)) },
  ];

  return (
    <div className="bg-gradient-to-r from-emerald-50 to-white border border-emerald-200 rounded-xl p-5 mb-4">
      <div className="text-[0.6875rem] uppercase tracking-wide text-emerald-700 font-semibold mb-3">
        Overview Total — Timestamp (Journey) + Absensi (Attendance)
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:divide-x md:divide-emerald-200/50">
        <div className="md:pr-6">
          {/* 1. Total Promotor */}
          <div className="text-base font-bold text-gray-900 mb-1.5">Total Promotor</div>
          <div className="text-3xl sm:text-4xl font-bold text-gray-900 leading-none">{(inStore + outStore).toLocaleString("id-ID")}</div>
          <div className="text-xs text-gray-700 mt-1.5">In Store: {inStore.toLocaleString("id-ID")} &middot; Out Store: {outStore.toLocaleString("id-ID")}</div>

          {/* 2. Total Anomali (Terindikasi) */}
          <div className="mt-4 pt-4 border-t border-emerald-200/50">
            <div className="text-base font-bold text-gray-900 mb-1">Total Anomali (Terindikasi)</div>
            <div className="text-[0.6875rem] text-gray-500 mb-2">Promotor dengan minimal 3 kejadian anomali (gabungan 6 kategori, Timestamp &amp; Absensi).</div>
            <div className="grid grid-cols-2 gap-4">
              <Num
                value={<>{anomaliInStoreCount.toLocaleString("id-ID")}/{inStore.toLocaleString("id-ID")} <span className="text-sm">({pctIn}%)</span></>}
                className="text-2xl font-bold text-amber-700 leading-none"
                onClick={() => onDetail("Total Anomali — In Store Promotor (per Kategori)", buildCategorySummary("In Store Promotor"), categorySummaryColumns)}
              >
                <div className="text-[0.6875rem] text-gray-700 mt-1">In Store Promotor</div>
              </Num>
              <Num
                value={<>{anomaliOutStoreCount.toLocaleString("id-ID")}/{outStore.toLocaleString("id-ID")} <span className="text-sm">({pctOut}%)</span></>}
                className="text-2xl font-bold text-fuchsia-700 leading-none"
                onClick={() => onDetail("Total Anomali — Out Store Promotor (per Kategori)", buildCategorySummary("Out Store Promotor"), categorySummaryColumns)}
              >
                <div className="text-[0.6875rem] text-gray-700 mt-1">Out Store Promotor</div>
              </Num>
            </div>
          </div>
        </div>

        <div className="md:pl-6">
          {/* 3. Rincian per Kategori Anomali — dipisah per tipe promotor */}
          <div className="text-base font-bold text-gray-900 mb-2">Rincian per Kategori Anomali</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: "In Store Promotor", data: categoryByType["In Store Promotor"], accent: "text-amber-700", border: "border-amber-200" },
              { label: "Out Store Promotor", data: categoryByType["Out Store Promotor"], accent: "text-fuchsia-700", border: "border-fuchsia-200" },
            ].map(({ label, data, accent, border }) => (
              <div key={label} className={`bg-white border ${border} rounded-lg overflow-hidden`}>
                <div className={`text-xs font-bold px-3 py-2 ${accent} bg-gray-50 border-b ${border}`}>{label}</div>
                <div className="divide-y divide-gray-100">
                  {[
                    { title: "Zona Waktu — Not Comply (<50% hari)", source: "Timestamp", value: data.zone.notComply, of: data.zone.total, unit: "promotor" },
                    ...(label === "Out Store Promotor" ? [] : [{ title: "GPS Toko N/A", source: "Timestamp & Absensi", value: data.toko.naCount, of: data.toko.totalToko, unit: "promotor" }]),
                    { title: "Durasi Bermasalah", source: "Absensi", value: data.durasi.count, of: data.durasi.total, unit: "promotor" },
                  ].map((row) => (
                    <div key={row.title} className="px-3 py-2">
                      <div className="text-[0.75rem] text-gray-700">
                        {row.title} <span className="text-[0.625rem] text-gray-400">({row.source})</span>
                      </div>
                      <div className="text-sm text-gray-900 mt-0.5">
                        <b className="text-base">{row.value.toLocaleString("id-ID")}</b> dari {row.of.toLocaleString("id-ID")} {row.unit}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4 pt-4 border-t border-emerald-200/50 md:divide-x md:divide-emerald-200/50">
        <div className="md:pr-6 space-y-2.5">
          <div className="bg-white border border-gray-200 rounded-lg px-3 py-2.5">
            <div className="text-[0.625rem] uppercase tracking-wide text-gray-400 font-semibold mb-1">Periode Timestamp</div>
            {timestampResult ? (
              <div className="text-sm text-gray-800">
                <span className="font-bold text-gray-900">{timestampResult.coverage.uniqueEmployees.toLocaleString("id-ID")} karyawan</span>
                {" "}&middot; {formatDateShort(timestampResult.coverage.dateMin)} s.d. {formatDateShort(timestampResult.coverage.dateMax)}
              </div>
            ) : <div className="text-sm text-gray-400">Data tidak tersedia</div>}
          </div>
          <div className="bg-white border border-gray-200 rounded-lg px-3 py-2.5">
            <div className="text-[0.625rem] uppercase tracking-wide text-gray-400 font-semibold mb-1">Periode Absensi</div>
            {absensiResult ? (
              <div className="text-sm text-gray-800">
                <span className="font-bold text-gray-900">{absensiResult.coverage.uniqueEmployees.toLocaleString("id-ID")} karyawan</span>
                {" "}&middot; {formatDateShort(absensiResult.coverage.dateMin)} s.d. {formatDateShort(absensiResult.coverage.dateMax)}
              </div>
            ) : <div className="text-sm text-gray-400">Data tidak tersedia</div>}
          </div>
          <div className="bg-white border border-gray-200 rounded-lg px-3 py-2.5">
            <div className="text-[0.625rem] uppercase tracking-wide text-gray-400 font-semibold mb-1">Selisih Cakupan: Timestamp & Absensi vs Total Promotor</div>
            {timestampResult && absensiResult ? (
              <ul className="text-sm text-gray-800 list-disc list-inside space-y-1">
                <li>Selisih total Timestamp: <span className="font-bold text-gray-900">{onlyInAbsensi.size.toLocaleString("id-ID")} karyawan</span></li>
                <li>Selisih total Absensi: <span className="font-bold text-gray-900">{onlyInTimestamp.size.toLocaleString("id-ID")} karyawan</span></li>
              </ul>
            ) : <div className="text-sm text-gray-400">Perlu kedua dataset untuk dibandingkan</div>}
          </div>
        </div>

        <div className="md:pl-6">
          {timestampResult && (
            <>
              <div className="text-sm font-bold text-gray-900 mb-1">Detail Zona Waktu (Timestamp)</div>
              <div className="text-[0.6875rem] text-gray-500 mb-2">Klik angka untuk melihat daftar promotor.</div>
              <div className="grid grid-cols-2 gap-3">
                <Num
                  value={zoneComplyIds.length.toLocaleString("id-ID")}
                  className="text-lg font-bold text-emerald-700 leading-none"
                  onClick={() => setRegionDrill({ title: "Comply (≥50% hari kerja) — per Region", rows: byZoneIds(zoneComplyIds).filter((v) => !v.zoneNotCompliant) })}
                >
                  <div className="text-[0.625rem] text-gray-700 mt-1">Comply (≥50% hari)</div>
                </Num>
                <Num
                  value={zoneNotComplyIds.length.toLocaleString("id-ID")}
                  className="text-lg font-bold text-red-700 leading-none"
                  onClick={() => setRegionDrill({ title: "Not Comply (<50% hari kerja) — per Region", rows: byZoneIds(zoneNotComplyIds).filter((v) => v.zoneNotCompliant) })}
                >
                  <div className="text-[0.625rem] text-gray-700 mt-1">Not Comply (&lt;50% hari)</div>
                </Num>
              </div>
              <ul className="text-[0.6875rem] text-gray-600 mt-2 list-disc list-inside">
                <li>Comply/Not Comply butuh 3 zona berturut-turut tanpa lompat (bukan sekadar 3 zona beda)</li>
                <li>Jarak GPS tidak menjadi parameter perhitungan</li>
                <li>Per orang: dilihat dari persentase hari comply — ≥50% hari comply → Comply, &lt;50% → Not Comply</li>
              </ul>
            </>
          )}
        </div>
      </div>

      <RegionDrillModal
        open={!!regionDrill}
        title={regionDrill?.title}
        rows={regionDrill?.rows}
        onClose={() => setRegionDrill(null)}
        onDrillToCluster={(region, cluster) => {
          if (!regionDrill) return;
          const filtered = (regionDrill.rows || []).filter((r) => (r.region || "-") === region && (r.cluster || "-") === cluster);
          const baseTitle = regionDrill.title.split(" — ")[0];
          setRegionDrill(null);
          onDetail(`${baseTitle} — ${region} / ${cluster}`, filtered, TIMESTAMP_COLUMNS);
        }}
      />
    </div>
  );
}

// ───────────────────────── Dashboard Page ─────────────────────────

// Bangun ulang semua agregat (total, byDate, topOffenders, anomalyCounts)
// dari sebuah result (Timestamp/Absensi) tapi DIBATASI ke 1 tipe promotor
// aja. `flagged` di result asli dan `all` itu row yang SAMA (reference sama
// persis), jadi cukup pakai Set buat cek "row ini termasuk flagged apa
// nggak" tanpa perlu re-derive logic isFlagged dari awal.
function computeTypeView(result, promotorType, isTimestamp) {
  if (!result) return null;
  const all = (result.all || []).filter((r) => r.promotorType === promotorType);
  const flaggedSet = new Set(result.flagged);
  const flagged = all.filter((r) => flaggedSet.has(r));
  const total = all.length;

  const byDateMap = {};
  all.forEach((r) => {
    byDateMap[r.date] = byDateMap[r.date] || { date: r.date, anomali: 0, total: 0 };
    byDateMap[r.date].total++;
    if (flaggedSet.has(r)) byDateMap[r.date].anomali++;
  });
  const byDate = Object.values(byDateMap).sort((a, b) => (a.date > b.date ? 1 : -1));
  const topOffenders = topNWithRole(flagged, (r) => r.employee_name, (r) => r.position, 5, (r) => r.region, (r) => r.cluster);

  const uniquePeople = (pred) => new Set(flagged.filter(pred).map((r) => r.employee_id).filter(Boolean)).size;
  const uniqueOutlets = (pred) => new Set(flagged.filter(pred).map((r) => r.rawOutletCode).filter(Boolean)).size;
  const uniqueCoverage = new Set(all.map((r) => r.employee_id).filter(Boolean)).size;

  // ── Proxy Efisiensi & Efektivitas Lapangan ──────────────────────────────
  // PENTING: ini BUKAN efektivitas penjualan/pencapaian (belum ada datanya).
  // Ini cuma indikator kedisiplinan dari data Timestamp/Absensi yang ada:
  //   - Tingkat Kehadiran (proxy Efektivitas): rasio hari-kerja tercatat vs
  //     total hari periode data — makin dekat 100%, makin konsisten hadir.
  //   - Tingkat Kepatuhan Pola Kerja (proxy Efisiensi): % hari/shift yang
  //     sesuai standar (zona waktu buat Timestamp, durasi wajar buat Absensi).
  // Sama kayak summarizeCoverage: .sort() polos ngurutin secara teks, bukan
  // kronologis — comparator eksplisit ini penting biar periodDays kehitung
  // bener (efek berantai kalau salah: Efektivitas jadi NaN -> tampil kosong).
  // Tanggal yang nggak valid (Invalid Date) di-filter DULU sebelum disortir —
  // kalau nggak, comparator balikin NaN buat baris itu dan hasil sortirnya
  // jadi nggak bisa diprediksi (bisa bikin dateMin ATAU dateMax jadi salah).
  const sortedDates = all.map((r) => r.date)
    .filter((v) => v && !Number.isNaN(new Date(v).getTime()))
    .sort((a, b) => new Date(a) - new Date(b));
  const periodDays = sortedDates.length ? daysBetween(sortedDates[0], sortedDates[sortedDates.length - 1]) : null;
  // FIX BUG NYATA: attendanceRate sebelumnya pakai `total` (jumlah BARIS
  // mentah) sebagai pembilang — tapi 1 orang bisa punya BEBERAPA kejadian
  // (kunjungan/shift) di HARI YANG SAMA (kunjungi beberapa toko sehari itu
  // NORMAL buat promotor, bukan kasus langka — 44% hari-kerja di data nyata
  // punya >1 kejadian). Itu bikin attendanceRate bisa lewat 100% (mustahil
  // buat rate kehadiran). Sekarang pembilangnya HARI UNIK per orang (bukan
  // jumlah kejadian mentah) — jadi nggak akan pernah lewat 100% lagi.
  const uniquePersonDays = new Set(all.map((r) => (r.employee_id && r.date) ? r.employee_id + "|" + r.date : null).filter(Boolean)).size;
  const attendanceRate = (uniqueCoverage && periodDays) ? (uniquePersonDays / (uniqueCoverage * periodDays)) * 100 : null;

  // ── Efektivitas & Efisiensi PER INDIVIDU — rumus PERSIS SAMA kayak versi
  // per-tipe di atas, cuma dihitung buat 1 orang (bukan digabung se-tipe):
  //   Efektivitas = hari-kerja tercatat orang itu / panjang periode data
  //   Efisiensi   = % hari/shift dia yang sesuai standar (zona/durasi)
  // Nempel langsung ke tiap baris (mutate in-place, biar `flagged` yang
  // dibangun dari reference equality ke `all` tetap valid).
  const perEmployee = new Map();
  all.forEach((r) => {
    if (!r.employee_id) return;
    const e = perEmployee.get(r.employee_id) || { days: 0, compliantDays: 0, uniqueDaySet: new Set() };
    e.days++;
    const isCompliant = isTimestamp ? !r.zoneNotCompliant : !r.durationIssue;
    if (isCompliant) e.compliantDays++;
    if (r.date) e.uniqueDaySet.add(r.date);
    perEmployee.set(r.employee_id, e);
  });
  all.forEach((r) => {
    const e = r.employee_id ? perEmployee.get(r.employee_id) : null;
    // FIX (sama kayak attendanceRate di atas): pakai jumlah HARI UNIK orang
    // itu (bukan jumlah kejadian mentah e.days) — biar nggak lewat 100% kalau
    // dia punya beberapa kejadian di hari yang sama.
    r.individualAttendanceRate = (e && periodDays) ? (e.uniqueDaySet.size / periodDays) * 100 : null;
    r.individualComplianceRate = (e && e.days) ? (e.compliantDays / e.days) * 100 : null;
  });

  if (isTimestamp) {
    const zoneNotCompliantCount = all.filter((r) => r.zoneNotCompliant).length;
    const complianceRate = total ? ((total - zoneNotCompliantCount) / total) * 100 : null;
    return {
      total, all, flagged, byDate, topOffenders, uniqueCoverage,
      attendanceRate, complianceRate,
      anomalyCounts: {
        zone: flagged.filter((v) => v.zoneNotCompliant).length,
        gpsIdentical: flagged.filter((v) => v.gpsIdentical).length,
        gpsIdenticalPeople: new Set(flagged.filter((v) => v.gpsIdentical).map((v) => v.employee_id)).size,
        status: uniquePeople((v) => v.statusAnomaly),
        farFromStore: uniquePeople((v) => v.farFromStore),
        noOutletData: uniqueOutlets((v) => v.noOutletData),
      },
    };
  }
  const durationIssueCount = all.filter((r) => r.durationIssue).length;
  const complianceRate = total ? ((total - durationIssueCount) / total) * 100 : null;
  return {
    total, all, flagged, byDate, topOffenders, uniqueCoverage,
    attendanceRate, complianceRate,
    anomalyCounts: {
      gpsFar: uniquePeople((s) => s.farFromStore),
      gpsNoOutlet: uniqueOutlets((s) => s.noOutletData),
      status: uniquePeople((s) => s.statusAnomaly),
      duration: flagged.filter((s) => s.durationIssue).length,
    },
  };
}

// ═══════ Overview (v138) — ringkasan visual buat presentasi ═══════
function fmtRingkas(n) {
  if (n == null || !isFinite(n)) return "-";
  const a = Math.abs(n);
  if (a >= 1e6) return (n / 1e6).toFixed(1).replace(".", ",") + " jt";
  if (a >= 1e4) return (n / 1e3).toFixed(1).replace(".", ",") + " rb";
  return Math.round(n).toLocaleString("id-ID");
}
const fmtPct = (v, d = 0) => (v == null || !isFinite(v) ? "-" : v.toFixed(d).replace(".", ",") + "%");

function computeOverview(timestampResult, absensiResult) {
  const allRows = [...(timestampResult?.all || []), ...(absensiResult?.all || [])];
  const per = new Map();
  let minDate = null, maxDate = null;
  allRows.forEach((r) => {
    if (r.date) {
      const d = String(r.date).slice(0, 10);
      if (!minDate || d < minDate) minDate = d;
      if (!maxDate || d > maxDate) maxDate = d;
    }
    if (!r.employee_id) return;
    const e = per.get(r.employee_id) || { id: r.employee_id, name: null, region: null, cluster: null, tenure: null, p: null, player: null, promotorType: null, days: new Set() };
    if (!e.name && r.employee_name && r.employee_name !== "-") e.name = r.employee_name;
    if (!e.region && r.region && r.region !== "-") e.region = r.region;
    if (!e.cluster && r.cluster && r.cluster !== "-") e.cluster = r.cluster;
    if (e.tenure == null && r.tenureMonths != null) e.tenure = r.tenureMonths;
    if (!e.player && r.outletPlayer) e.player = r.outletPlayer;
    if (!e.promotorType && r.promotorType) e.promotorType = r.promotorType;
    if (!e.p && r.pencapaian && r.pencapaian.ncaNCA != null) e.p = r.pencapaian;
    if (r.date) e.days.add(String(r.date).slice(0, 10));
    per.set(r.employee_id, e);
  });
  const items = [];
  const diag = { orang: per.size, adaNca: 0, adaMasaKerja: 0 };
  per.forEach((e) => {
    if (e.p) diag.adaNca++;
    if (e.tenure != null) diag.adaMasaKerja++;
    if (!e.p || e.tenure == null) return;
    const target = getTargetNCA(e.tenure);
    if (target == null) return;
    const p = e.p;
    items.push({
      id: e.id, name: e.name || e.id, sub: [e.cluster, e.region].filter(Boolean).join(" · "), region: e.region || "Tanpa Region",
      player: e.player, value: p.ncaNCA, target, ratio: p.ncaNCA / target, days: e.days.size,
      gar: p.ncaGAR, nca: p.ncaNCA, fresh: p.ncaFresh, good: p.ncaGoodSRC, bad: p.ncaBadSRC, unid: p.ncaUnidentified,
      tenure: e.tenure, garRows: p.garRows, promotorType: e.promotorType,
      ekstrem: p.ncaGAR != null && p.ncaGAR >= 10 * target,
    });
  });
  const summarize = (list) => {
    const n = list.length;
    const nca = list.reduce((a, b) => a + (b.nca || 0), 0);
    const tgt = list.reduce((a, b) => a + b.target, 0);
    const capai = list.filter((x) => x.nca >= x.target).length;
    const nol = list.filter((x) => !x.nca).length;
    return { n, nca, tgt, pct: tgt ? (nca / tgt) * 100 : null, capai, pctCapai: n ? (capai / n) * 100 : null, nol };
  };
  const byTipe = (t) => (t === "all" ? items : items.filter((x) => x.promotorType === t));
  const regionRows = (t) => {
    const m = new Map();
    byTipe(t).forEach((x) => {
      const r = m.get(x.region) || { region: x.region, nca: 0, tgt: 0, n: 0 };
      r.nca += x.nca || 0; r.tgt += x.target; r.n++;
      m.set(x.region, r);
    });
    return [...m.values()].map((r) => ({ ...r, pct: r.tgt ? (r.nca / r.tgt) * 100 : 0 })).sort((a, b) => b.tgt - a.tgt);
  };
  const top = (t, n = 5) => [...byTipe(t)].sort((a, b) => b.ratio - a.ratio || b.value - a.value).slice(0, n);
  return {
    total: items.length, minDate, maxDate, diag,
    all: summarize(items), inStore: summarize(byTipe("In Store Promotor")), outStore: summarize(byTipe("Out Store Promotor")),
    regionRows, top, ekstremCount: items.filter((x) => x.ekstrem).length,
  };
}

function ProgressBar({ pct, color = "bg-blue-500", h = "h-2.5" }) {
  const w = Math.max(0, Math.min(100, pct || 0));
  return (
    <div className={`w-full ${h} bg-gray-100 rounded-full overflow-hidden`}>
      <div className={`${h} ${color} rounded-full transition-all`} style={{ width: `${w}%` }} />
    </div>
  );
}

function OverviewView({ ov, sum, onPerson }) {
  const [tipe, setTipe] = useState("all");
  if (!ov || ov.total === 0) {
    return (
      <div className="bg-white border border-gray-200 rounded-xl p-6 text-sm text-gray-500">
        {ov && ov.diag && ov.diag.orang > 0 ? (
          <>
            Overview belum bisa ditampilkan. Dari {ov.diag.orang.toLocaleString("id-ID")} promotor di data: {ov.diag.adaNca.toLocaleString("id-ID")} punya angka GAR/NCA dan {ov.diag.adaMasaKerja.toLocaleString("id-ID")} punya masa kerja (butuh Join Date dari DOP).{" "}
            {ov.diag.adaNca === 0
              ? "Artinya file GAR/NCA belum ikut tergabung (atau NIK-nya tidak cocok dengan File_HR) — cek slot GAR/NCA di merger tool lalu gabungkan ulang."
              : "Artinya Join Date_DOP kosong di hasil gabungan — cek file DOP dan kolom Employee ID-nya di merger tool."}{" "}
            Tab "Detail" tetap bisa dipakai.
          </>
        ) : (
          <>Data NCA/GAR belum ada di CSV yang di-upload, jadi Overview belum bisa ditampilkan. Gabungkan file GAR/NCA lewat merger tool, lalu upload ulang. Tab "Detail" tetap bisa dipakai.</>
        )}
      </div>
    );
  }
  const tipeLabel = { all: "Semua", "In Store Promotor": "In Store", "Out Store Promotor": "Out Store" };
  const sel = tipe === "all" ? ov.all : tipe === "In Store Promotor" ? ov.inStore : ov.outStore;
  const regions = ov.regionRows(tipe).slice(0, 8);
  const topList = ov.top(tipe, 5);
  const barColor = (pct) => (pct >= 100 ? "bg-emerald-500" : pct >= 70 ? "bg-blue-500" : pct >= 40 ? "bg-indigo-400" : "bg-amber-400");
  const periode = ov.minDate && ov.maxDate ? `${fmtTanggal(ov.minDate)} – ${fmtTanggal(ov.maxDate)}` : "-";
  return (
    <div className="w-full">
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-gray-900">Ringkasan Kinerja Promotor</h2>
        <div className="text-sm text-gray-500">Gambaran singkat pencapaian NCA dan kedisiplinan data. Klik nama promotor untuk lihat detail.</div>
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-4">
        <div className="bg-white border border-gray-200 rounded-lg px-3 py-1.5 text-sm text-gray-700">Periode data: <b>{periode}</b></div>
        <div className="flex bg-gray-100 rounded-lg p-0.5">
          {Object.keys(tipeLabel).map((k) => (
            <button key={k} type="button" onClick={() => setTipe(k)}
              className={`px-3 py-1 text-sm rounded-md ${tipe === k ? "bg-white shadow text-indigo-700 font-semibold" : "text-gray-600"}`}>{tipeLabel[k]}</button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
        <div className="bg-white border border-gray-200 rounded-2xl p-5">
          <div className="text-[0.6875rem] tracking-wide uppercase font-semibold text-gray-500">New Customer Acq. (NCA)</div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-4xl font-extrabold text-gray-900">{fmtRingkas(sel.nca)}</span>
            <span className="text-sm text-gray-500">/ {fmtRingkas(sel.tgt)} target</span>
          </div>
          <div className="mt-3"><ProgressBar pct={sel.pct} color={barColor(sel.pct)} /></div>
          <div className="mt-2 text-sm text-gray-600">{fmtPct(sel.pct)} dari target · {sel.n.toLocaleString("id-ID")} promotor dinilai</div>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-5">
          <div className="text-[0.6875rem] tracking-wide uppercase font-semibold text-gray-500">Promotor Capai Target</div>
          <div className="mt-2 text-4xl font-extrabold text-gray-900">{fmtPct(sel.pctCapai)}</div>
          <div className="mt-3"><ProgressBar pct={sel.pctCapai} color="bg-emerald-500" /></div>
          <div className="mt-2 text-sm text-gray-600">{sel.capai.toLocaleString("id-ID")} dari {sel.n.toLocaleString("id-ID")} promotor</div>
          <div className="text-xs text-gray-400 mt-0.5">{sel.nol.toLocaleString("id-ID")} promotor belum punya NCA (0)</div>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-5">
          <div className="text-[0.6875rem] tracking-wide uppercase font-semibold text-gray-500">Promotor dengan Anomali</div>
          {[
            { l: "In Store", pct: sum?.pctIn, n: sum?.anomaliInStoreCount, tot: sum?.inStore, t: "In Store Promotor" },
            { l: "Out Store", pct: sum?.pctOut, n: sum?.anomaliOutStoreCount, tot: sum?.outStore, t: "Out Store Promotor" },
          ].filter((r) => tipe === "all" || r.t === tipe).map((r) => (
            <div key={r.l} className="mt-3">
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-gray-700">{r.l}</span>
                <span className="text-2xl font-extrabold text-gray-900">{fmtPct(r.pct, 1)}</span>
              </div>
              <ProgressBar pct={r.pct} color={r.pct > 20 ? "bg-red-400" : "bg-amber-400"} h="h-2" />
              <div className="text-xs text-gray-400 mt-0.5">{(r.n ?? 0).toLocaleString("id-ID")} dari {(r.tot ?? 0).toLocaleString("id-ID")} promotor (≥3 kejadian)</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white border border-gray-200 rounded-2xl p-5">
          <div className="text-lg font-bold text-gray-900 mb-1">NCA per Region</div>
          <div className="text-xs text-gray-400 mb-3">Total NCA dibanding total target promotor di region itu. Hijau = capai, kuning = masih jauh.</div>
          <div className="space-y-3">
            {regions.map((r) => (
              <div key={r.region}>
                <div className="flex items-baseline justify-between text-sm">
                  <span className="font-medium text-gray-800 truncate pr-2">{r.region}</span>
                  <span className="shrink-0 text-gray-700"><b>{fmtRingkas(r.nca)}</b> <span className="text-gray-400">/ {fmtRingkas(r.tgt)}</span></span>
                </div>
                <ProgressBar pct={r.pct} color={barColor(r.pct)} h="h-2.5" />
                <div className="text-[0.6875rem] text-gray-400">{fmtPct(r.pct)} · {r.n.toLocaleString("id-ID")} promotor</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-5">
          <div className="text-lg font-bold text-gray-900 mb-1">Top 5 Promotor</div>
          <div className="text-xs text-gray-400 mb-3">Urut capaian NCA terhadap target. Klik nama untuk detail.</div>
          <div className="divide-y divide-gray-100">
            {topList.map((it, i) => {
              const initials = String(it.name).split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
              return (
                <button key={it.id} type="button" onClick={() => onPerson(it, "NCA")} className="w-full flex items-center gap-3 py-3 text-left hover:bg-gray-50 rounded-lg px-1">
                  <div className="w-10 h-10 shrink-0 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-sm font-bold text-gray-600">{initials}</div>
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-gray-900 truncate">{i + 1}. {it.name}{it.ekstrem ? <span className="ml-1 text-amber-600" title="Angka sangat tinggi, perlu dicek">⚠</span> : null}</div>
                    <div className="text-xs text-gray-500 truncate">{it.sub || "-"}{it.promotorType ? ` · ${tipePromotorLabel(it.promotorType)}` : ""}{it.player ? ` · ${it.player}` : ""}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-lg font-bold text-emerald-600">{fmtRingkas(it.nca)}</div>
                    <div className="text-[0.6875rem] text-gray-400">target {it.target}</div>
                  </div>
                </button>
              );
            })}
          </div>
          {topList.some((x) => x.ekstrem) && (
            <div className="mt-3 text-[0.6875rem] text-amber-700 bg-amber-50 border border-amber-200 rounded px-2 py-1">⚠ = angka ≥10× target. Rumus konsisten, tapi perlu dikonfirmasi (lihat panel "Cek Kualitas Data" di tab Detail).</div>
          )}
        </div>
      </div>
      {ov.ekstremCount > 0 && (
        <div className="mt-3 text-[0.6875rem] text-gray-400">{ov.ekstremCount} promotor bernilai ≥10× target ikut dihitung di total. Cek di tab Detail → Cek Kualitas Data.</div>
      )}
    </div>
  );
}

function DashboardPage(props) {
  const {
    timestampData,
    absensiData, moveThresholdM, setMoveThresholdM, shortHr, setShortHr, longHr, setLongHr, scopeLabel,
  } = props;

  const [view, setView] = useState("overview");
  const [detail, setDetail] = useState(null);
  const openDetail = useCallback((title, rows, columns, summary) => setDetail({ title, rows, columns, summary }), []);
  const closeDetail = useCallback(() => setDetail(null), []);
  // Klik nama di Top 3 → popup riwayat aktivitas promotor itu (Absensi + Timestamp).
  const openPerson = (it, metric) => {
    const rows = buildPersonRows(it.id, timestampResult, absensiResult);
    const info = [`${metric} ${it.value.toLocaleString("id-ID")}/${it.target}`, it.days != null ? `${it.days} hari aktif` : null, it.promotorType ? tipePromotorLabel(it.promotorType) : null, it.player, it.sub].filter(Boolean).join(" · ");
    const fmt = (v) => (v == null ? "-" : v.toLocaleString("id-ID"));
    const tenureTxt = it.tenure == null ? "-" : it.tenure < 1 ? "< 1 bulan" : `${Math.floor(it.tenure)} bulan`;
    const summary = [
      { label: "GAR", value: `${fmt(it.gar)} / target ${it.target}` },
      { label: "NCA", value: `${fmt(it.nca)} / target ${it.target}` },
      { label: "Fresh IMEI", value: fmt(it.fresh) },
      { label: "Good SRC", value: fmt(it.good) },
      { label: "Bad SRC", value: fmt(it.bad) },
      { label: "Unidentified IMEI", value: fmt(it.unid) },
      { label: "Masa kerja", value: tenureTxt },
      ...(it.days != null ? [{ label: "Hari aktif", value: `${it.days} hari` }] : []),
      { label: "Tipe promotor", value: tipePromotorLabel(it.promotorType) },
      { label: "Tipe outlet", value: it.player || "-" },
      { label: "Wilayah", value: it.sub || "-" },
    ];
    const issues = cekDataPerson(it);
    summary.push({ label: "Cek data", value: issues.length ? `⚠ ${issues.length} temuan` : "✓ Konsisten", clickable: issues.length > 0 });
    const note = issues.length ? "Temuan cek data: " + issues.map((k) => CEK_ATURAN[k]).join("; ") + "." : null;
    const f = (v) => (v == null ? "-" : v.toLocaleString("id-ID"));
    const findings = issues.map((k) => {
      if (k === "ncaFresh") return { title: CEK_ATURAN[k], detail: `NCA ${f(it.nca)} seharusnya = Fresh IMEI ${f(it.fresh)} + Good SRC ${f(it.good)} = ${f((it.fresh || 0) + (it.good || 0))}. Selisih ${f(Math.abs(it.nca - ((it.fresh || 0) + (it.good || 0))))}.`, saran: "Cek baris NIK ini di file NCA vs file GAR; kemungkinan beda periode/file." };
      if (k === "garNca") return { title: CEK_ATURAN[k], detail: `GAR ${f(it.gar)} seharusnya = NCA ${f(it.nca)} + Bad SRC ${f(it.bad)} + Unidentified IMEI ${f(it.unid)} = ${f((it.nca || 0) + (it.bad || 0) + (it.unid || 0))}. Selisih ${f(Math.abs(it.gar - ((it.nca || 0) + (it.bad || 0) + (it.unid || 0))))}.`, saran: "Cek apakah file GAR dan NCA dari periode yang sama." };
      if (k === "ekstrem") return { title: CEK_ATURAN[k], detail: `GAR ${f(it.gar)} = ${it.target ? (it.gar / it.target).toFixed(1).replace(".", ",") : "-"}× target (${it.target}). Rumus GAR/NCA konsisten, tapi angkanya jauh di atas wajar untuk satu orang.`, saran: "Konfirmasi ke atasan/area: apakah benar (mis. event/bulk activation) atau NIK dipakai bersama." };
      return { title: CEK_ATURAN[k], detail: `NIK ini muncul di ${it.garRows || "beberapa"} baris pada file GAR, angkanya dijumlahkan oleh merger. Total di file NCA bisa berbeda.`, saran: "Bandingkan dengan file NCA (acuan utama) untuk NIK ini." };
    });
    openDetail(`${it.name} — ${info}`, rows, PERSON_ACTIVITY_COLUMNS, { items: summary, note, findings: findings.length ? findings : null });
  };

  const timestampResult = useMemo(() => timestampData ? processTimestamp(timestampData, moveThresholdM) : null, [timestampData, moveThresholdM]);
  const absensiResult = useMemo(() => absensiData ? processAbsensi(absensiData, moveThresholdM, shortHr, longHr) : null, [absensiData, moveThresholdM, shortHr, longHr]);
  const insights = useMemo(() => computeInsights(timestampResult, absensiResult), [timestampResult, absensiResult]);
  const overview = useMemo(() => computeOverview(timestampResult, absensiResult), [timestampResult, absensiResult]);
  const overviewSum = useMemo(() => computeExportSummary(timestampResult, absensiResult), [timestampResult, absensiResult]);

  // Views baru: dipecah per TIPE PROMOTOR (bukan per sumber data lagi).
  // Masing-masing tetap punya sub-bagian Timestamp & Absensi di dalamnya,
  // karena kategori anomalinya emang beda per sumber — cuma level
  // pengelompokan PALING LUAR yang sekarang Tipe, bukan Sumber.
  const inStoreTs = useMemo(() => computeTypeView(timestampResult, "In Store Promotor", true), [timestampResult]);
  const inStoreAb = useMemo(() => computeTypeView(absensiResult, "In Store Promotor", false), [absensiResult]);
  const outStoreTs = useMemo(() => computeTypeView(timestampResult, "Out Store Promotor", true), [timestampResult]);
  const outStoreAb = useMemo(() => computeTypeView(absensiResult, "Out Store Promotor", false), [absensiResult]);

  const [pptStatus, setPptStatus] = useState(""); // "" | "generating" | "done" | "error"
  const [efficiencyDrill, setEfficiencyDrill] = useState(null); // { title, personRows } | null

  const generatePPT = useCallback(async () => {
    setPptStatus("generating");
    try {
      const sum = computeExportSummary(timestampResult, absensiResult);
      const pctIn = sum.pctIn.toFixed(1).replace(".", ",");
      const pctOut = sum.pctOut.toFixed(1).replace(".", ",");
      const fmt = (n) => (n == null ? "-" : n.toFixed(1).replace(".", ","));
      const today = new Date().toLocaleDateString("id-ID", { day: "2-digit", month: "long", year: "numeric" });

      // ── palet resmi XLSMART (diambil dari template PPT kantor) ──
      const NAVY = "2316AA", BRAND_PINK = "EA3363", ICE = "D8D2F5", WHITE = "FFFFFF", INK = "1F2937", MUTED = "6B7280";
      const TEAL = "0D9488", RED = "DC2626", AMBER = "D97706", FUCHSIA = "A21CAF";
      const CARD_BG = "F7F9FC", LINE = "E2E8F0";
      const FONT_HEAD = "Cambria", FONT_BODY = "Calibri";
      const W = 13.33, H = 7.5;

      const pres = new pptxgen();
      pres.layout = "LAYOUT_WIDE";

      const bgSlide = (dark) => {
        const s = pres.addSlide();
        s.background = { color: dark ? NAVY : WHITE };
        return s;
      };
      const logo = (s, dark) => {
        const b64 = dark ? XLSMART_LOGO_TRANSPARENT_B64 : XLSMART_LOGO_WHITE_B64;
        s.addImage({ data: `data:image/png;base64,${b64}`, x: W - 2.25, y: 0.42, w: 1.75, h: 0.32 });
      };
      const kicker = (s, text, dark) => s.addText(text.toUpperCase(), {
        x: 0.7, y: 0.55, w: 8, h: 0.35, fontFace: FONT_BODY, fontSize: 12, bold: true,
        color: dark ? ICE : BRAND_PINK, charSpacing: 2, margin: 0,
      });
      const title = (s, text, dark) => s.addText(text, {
        x: 0.7, y: 0.9, w: 10.2, h: 1.0, fontFace: FONT_HEAD, fontSize: 30, bold: true,
        color: dark ? WHITE : NAVY, margin: 0,
      });
      const pageNum = (s, n, dark) => s.addText(String(n).padStart(2, "0"), {
        x: W - 0.9, y: H - 0.55, w: 0.6, h: 0.35, fontFace: FONT_BODY, fontSize: 10,
        color: dark ? "B8AEE8" : "9CA3AF", align: "right", margin: 0,
      });

      // ── Slide 1: Judul ──
      {
        const s = bgSlide(true);
        s.addShape("ellipse", { x: 9.9, y: -2.0, w: 6.2, h: 6.2, fill: { color: "3B2CC4" }, line: { type: "none" } });
        s.addShape("ellipse", { x: 11.6, y: -0.6, w: 3.4, h: 3.4, fill: { color: BRAND_PINK }, line: { type: "none" } });
        s.addText("DASHBOARD ANOMALI LAPANGAN", { x: 0.9, y: 2.5, w: 10, h: 0.4, fontFace: FONT_BODY, fontSize: 13, bold: true, color: ICE, charSpacing: 3, margin: 0 });
        s.addText("Ringkasan Kedisiplinan & Integritas Data Promotor", { x: 0.9, y: 2.95, w: 11, h: 1.3, fontFace: FONT_HEAD, fontSize: 34, bold: true, color: WHITE, margin: 0, lineSpacingMultiple: 1.05 });
        s.addText(`Dihasilkan otomatis dari dashboard  •  ${today}`, { x: 0.9, y: 4.1, w: 10.5, h: 0.5, fontFace: FONT_BODY, fontSize: 14, italic: true, color: ICE, margin: 0 });
        logo(s, true);
      }

      // ── Slide 2: Apa yang Ditandai Sebagai Anomali? ──
      {
        const s = bgSlide(false);
        kicker(s, "Sebelum Membaca Data", false);
        title(s, "Apa yang Ditandai Sebagai Anomali?", false);

        const cats = [
          { t: "Kunjungan Hanya Satu Waktu", d: "Promotor seharusnya melakukan check-in pada beberapa waktu berbeda sepanjang hari (pagi, siang, sore) — bukan hanya satu kali lalu selesai." },
          { t: "Lokasi GPS Selalu Sama", d: "Beberapa kali check-in dalam satu hari, namun titik GPS-nya persis sama — mengindikasikan tidak ada perpindahan lokasi sama sekali." },
          { t: "Lokasi Jauh dari Toko", d: "Lokasi perangkat saat check-in ternyata jauh dari toko yang seharusnya dikunjungi pada hari tersebut." },
          { t: "Data Toko Belum Lengkap", d: "Lokasi toko belum tercatat di sistem, sehingga jarak belum dapat diperiksa. Ini bukan kesalahan promotor, melainkan data yang belum lengkap." },
          { t: "Aktivitas Setelah Resign", d: "Terdapat rekam aktivitas SETELAH tanggal resign promotor tersebut — seharusnya sudah tidak ada aktivitas kerja." },
          { t: "Durasi Kerja Tidak Wajar", d: "Durasi kerja terlalu singkat, terlalu panjang, atau tidak tercatat waktu selesainya (lupa check-out)." },
        ];
        const gridX = 0.7, gridY = 1.9, cw = 3.85, ch = 1.5, gx = 0.2, gy = 0.18;
        cats.forEach((cat, i) => {
          const col = i % 3, row = Math.floor(i / 3);
          const x = gridX + col * (cw + gx), y = gridY + row * (ch + gy);
          s.addShape("roundRect", { x, y, w: cw, h: ch, rectRadius: 0.08, fill: { color: CARD_BG }, line: { color: LINE, width: 1 } });
          s.addText(cat.t, { x: x + 0.2, y: y + 0.14, w: cw - 0.4, h: 0.5, fontFace: FONT_HEAD, fontSize: 13, bold: true, color: NAVY, margin: 0, lineSpacingMultiple: 1.05 });
          s.addText(cat.d, { x: x + 0.2, y: y + 0.62, w: cw - 0.4, h: 0.85, fontFace: FONT_BODY, fontSize: 10, color: MUTED, margin: 0, lineSpacingMultiple: 1.15 });
        });

        s.addShape("roundRect", { x: 0.7, y: 5.45, w: 11.9, h: 1.3, rectRadius: 0.08, fill: { color: "FFFBEB" }, line: { color: "FCD34D", width: 1 } });
        s.addText([
          { text: "Satu kali kejadian adalah hal yang wajar.  ", options: { bold: true, color: AMBER } },
          { text: "Setiap orang dapat sesekali mengalami kendala GPS atau lupa. Yang perlu diperhatikan adalah promotor dengan kejadian berulang — minimal 3 kali — bukan kejadian tunggal.", options: { color: INK } },
        ], { x: 1.0, y: 5.6, w: 11.3, h: 1.0, fontFace: FONT_BODY, fontSize: 12.5, valign: "middle", margin: 0, lineSpacingMultiple: 1.3 });
        logo(s, false);
        pageNum(s, 2, false);
      }

      // ── Slide 3 (BARU): Metodologi & Parameter yang Digunakan ──
      {
        const s = bgSlide(false);
        kicker(s, "Sebelum Membaca Data", false);
        title(s, "Metodologi & Parameter yang Digunakan", false);
        s.addText("Ambang batas di bawah ini bisa diatur di dashboard — angka berikut adalah nilai yang aktif dipakai saat laporan ini dibuat.", {
          x: 0.7, y: 1.75, w: 11.9, h: 0.4, fontFace: FONT_BODY, fontSize: 12, italic: true, color: MUTED, margin: 0,
        });

        const pW = 3.77, pGap = 0.4, pX0 = 0.7, pY0 = 2.3, pH = 2.1;

        // Kartu 1: Jarak
        s.addShape("roundRect", { x: pX0, y: pY0, w: pW, h: pH, rectRadius: 0.08, fill: { color: CARD_BG }, line: { color: LINE, width: 1 } });
        s.addText("Jarak", { x: pX0 + 0.25, y: pY0 + 0.15, w: pW - 0.5, h: 0.35, fontFace: FONT_BODY, fontSize: 11.5, bold: true, color: MUTED, margin: 0 });
        s.addText(`${moveThresholdM} meter`, { x: pX0 + 0.25, y: pY0 + 0.48, w: pW - 0.5, h: 0.45, fontFace: FONT_HEAD, fontSize: 20, bold: true, color: NAVY, margin: 0 });
        s.addText("Jarak maksimum wajar antara lokasi check-in dan koordinat toko sebelum ditandai \"lokasi jauh dari toko\".", {
          x: pX0 + 0.25, y: pY0 + 1.02, w: pW - 0.5, h: 0.95, fontFace: FONT_BODY, fontSize: 9.5, color: MUTED, margin: 0, lineSpacingMultiple: 1.2,
        });

        // Kartu 2: Durasi (Pendek + Panjang digabung dalam 1 kartu)
        const dX = pX0 + pW + pGap;
        s.addShape("roundRect", { x: dX, y: pY0, w: pW, h: pH, rectRadius: 0.08, fill: { color: CARD_BG }, line: { color: LINE, width: 1 } });
        s.addText("Durasi", { x: dX + 0.25, y: pY0 + 0.15, w: pW - 0.5, h: 0.35, fontFace: FONT_BODY, fontSize: 11.5, bold: true, color: MUTED, margin: 0 });
        s.addText(`Pendek: < ${shortHr} jam`, { x: dX + 0.25, y: pY0 + 0.48, w: pW - 0.5, h: 0.35, fontFace: FONT_HEAD, fontSize: 15.5, bold: true, color: NAVY, margin: 0 });
        s.addText(`Panjang: > ${longHr} jam`, { x: dX + 0.25, y: pY0 + 0.83, w: pW - 0.5, h: 0.35, fontFace: FONT_HEAD, fontSize: 15.5, bold: true, color: NAVY, margin: 0 });
        s.addText("Durasi kerja di luar rentang ini ditandai sebagai \"terlalu singkat\" atau \"terlalu panjang\".", {
          x: dX + 0.25, y: pY0 + 1.24, w: pW - 0.5, h: 0.75, fontFace: FONT_BODY, fontSize: 9.5, color: MUTED, margin: 0, lineSpacingMultiple: 1.2,
        });

        // Kartu 3: Total Kejadian
        const tX = dX + pW + pGap;
        s.addShape("roundRect", { x: tX, y: pY0, w: pW, h: pH, rectRadius: 0.08, fill: { color: CARD_BG }, line: { color: LINE, width: 1 } });
        s.addText("Total Kejadian", { x: tX + 0.25, y: pY0 + 0.15, w: pW - 0.5, h: 0.35, fontFace: FONT_BODY, fontSize: 11.5, bold: true, color: MUTED, margin: 0 });
        s.addText("≥ 3 kejadian", { x: tX + 0.25, y: pY0 + 0.48, w: pW - 0.5, h: 0.45, fontFace: FONT_HEAD, fontSize: 20, bold: true, color: NAVY, margin: 0 });
        s.addText("Promotor ditandai perlu diperiksa hanya bila total kejadian anomali (gabungan 6 kategori & 2 sumber data) mencapai minimal 3 kali — bukan 1 kejadian tunggal.", {
          x: tX + 0.25, y: pY0 + 1.02, w: pW - 0.5, h: 0.95, fontFace: FONT_BODY, fontSize: 9.5, color: MUTED, margin: 0, lineSpacingMultiple: 1.2,
        });

        s.addShape("roundRect", { x: 0.7, y: 4.75, w: 11.9, h: 1.7, rectRadius: 0.08, fill: { color: "F0F4FF" }, line: { color: "C7D2FE", width: 1 } });
        s.addText("Aturan Zona Waktu (khusus kategori \"Kunjungan Hanya Satu Waktu\")", { x: 1.0, y: 4.9, w: 11.3, h: 0.35, fontFace: FONT_BODY, fontSize: 11.5, bold: true, color: NAVY, margin: 0 });
        s.addText("Check-in dikelompokkan ke 5 zona jam: Pagi (07–10), Siang (11–14), Sore (15–18), Malam 1 (19–22), Malam 2 (23–00). Comply per hari = tercapai minimal 3 zona BERTURUT-TURUT tanpa lompat (boleh mulai dari zona mana saja). Per orang: Comply bila ≥50% hari kerjanya comply, Not Comply bila di bawah itu.", {
          x: 1.0, y: 5.28, w: 11.3, h: 1.05, fontFace: FONT_BODY, fontSize: 10.5, color: INK, margin: 0, lineSpacingMultiple: 1.25,
        });
        logo(s, false);
        pageNum(s, 3, false);
      }

      // ── Slide 4: Soal Angka Efisiensi & Efektivitas + Prinsip Fairness ──
      {
        const s = bgSlide(true);
        s.addShape("ellipse", { x: 10.5, y: -1.6, w: 4.7, h: 4.7, fill: { color: "3B2CC4" }, line: { type: "none" } });
        s.addShape("ellipse", { x: 11.9, y: -0.5, w: 2.7, h: 2.7, fill: { color: BRAND_PINK }, line: { type: "none" } });
        kicker(s, "Sebelum Membaca Data", true);
        title(s, "Dua Hal Penting Sebelum Melanjutkan", true);

        s.addShape("roundRect", { x: 0.7, y: 1.9, w: 11.9, h: 2.3, rectRadius: 0.1, fill: { color: "3B2CC4" }, line: { type: "none" } });
        s.addText("1. Angka Efisiensi dan Efektivitas di Sini Bukan Angka Penjualan", { x: 1.1, y: 2.1, w: 11.1, h: 0.5, fontFace: FONT_HEAD, fontSize: 15, bold: true, color: WHITE, margin: 0 });
        s.addText("Data pencapaian penjualan belum tersedia. Sebagai gantinya, dua hal berikut diukur dari data yang sudah ada:", {
          x: 1.1, y: 2.6, w: 11.1, h: 0.55, fontFace: FONT_BODY, fontSize: 12.5, color: ICE, margin: 0, lineSpacingMultiple: 1.25,
        });
        s.addText([
          { text: "•  Efektivitas — ", options: { bold: true, color: WHITE } },
          { text: "seberapa konsisten promotor menunjukkan aktivitas, dibandingkan jumlah hari kerja yang seharusnya", options: { color: ICE } },
        ], { x: 1.1, y: 3.2, w: 11.1, h: 0.4, fontFace: FONT_BODY, fontSize: 12.5, margin: 0 });
        s.addText([
          { text: "•  Efisiensi — ", options: { bold: true, color: WHITE } },
          { text: "dari hari kerja yang tercatat, berapa persen yang polanya sesuai standar (jam kerja dan jadwal kunjungan)", options: { color: ICE } },
        ], { x: 1.1, y: 3.6, w: 11.1, h: 0.4, fontFace: FONT_BODY, fontSize: 12.5, margin: 0 });

        s.addText("2. Anomali Bukan Berarti Kesalahan Individu", { x: 0.7, y: 4.55, w: 11.4, h: 0.45, fontFace: FONT_HEAD, fontSize: 15, bold: true, color: ICE, margin: 0 });
        const principles = [
          "Anomali adalah titik awal untuk pemeriksaan lebih lanjut, bukan keputusan atau sanksi langsung. Verifikasi tetap diperlukan sebelum diambil tindakan.",
          "Anomali yang terjadi serentak pada tanggal atau perangkat yang sama umumnya menunjukkan kendala sistem, bukan kesalahan masing-masing individu.",
        ];
        principles.forEach((p, i) => {
          const y = 5.05 + i * 0.85;
          s.addShape("ellipse", { x: 0.7, y: y + 0.06, w: 0.13, h: 0.13, fill: { color: ICE }, line: { type: "none" } });
          s.addText(p, { x: 1.05, y: y - 0.12, w: 11.4, h: 0.7, fontFace: FONT_BODY, fontSize: 12.5, color: WHITE, margin: 0, lineSpacingMultiple: 1.25 });
        });
        logo(s, true);
        pageNum(s, 4, true);
      }

      // ── Slide 5: Overview ──
      {
        const s = bgSlide(false);
        kicker(s, "Ringkasan Data", false);
        title(s, "Berapa Banyak yang Perlu Diperiksa Lebih Lanjut?", false);
        const stats = [
          { v: sum.totalPromotorAll.toLocaleString("id-ID"), l: "Total Promotor", c: NAVY },
          { v: `${sum.anomaliInStoreCount.toLocaleString("id-ID")}/${sum.inStore.toLocaleString("id-ID")}`, l: `In Store — Perlu Diperiksa Lebih Lanjut (${pctIn}%)`, c: AMBER },
          { v: `${sum.anomaliOutStoreCount.toLocaleString("id-ID")}/${sum.outStore.toLocaleString("id-ID")}`, l: `Out Store — Perlu Diperiksa Lebih Lanjut (${pctOut}%)`, c: FUCHSIA },
        ];
        const cw = 3.75, gap = 0.35, x0 = 0.7, y0 = 2.4;
        stats.forEach((st, i) => {
          const x = x0 + i * (cw + gap);
          s.addShape("roundRect", { x, y: y0, w: cw, h: 2.1, rectRadius: 0.08, fill: { color: CARD_BG }, line: { color: LINE, width: 1 } });
          s.addText(st.v, { x: x + 0.25, y: y0 + 0.25, w: cw - 0.5, h: 0.95, fontFace: FONT_HEAD, fontSize: 30, bold: true, color: st.c, margin: 0 });
          s.addText(st.l, { x: x + 0.25, y: y0 + 1.25, w: cw - 0.5, h: 0.7, fontFace: FONT_BODY, fontSize: 11.5, color: MUTED, margin: 0, lineSpacingMultiple: 1.15 });
        });
        s.addText("Angka di atas hanya mencakup promotor dengan kejadian berulang (minimal 3 kali) — bukan kejadian tunggal.", {
          x: 0.7, y: 4.9, w: 11.9, h: 0.6, fontFace: FONT_BODY, fontSize: 12.5, italic: true, color: MUTED, margin: 0,
        });

        const cats = [
          { l: `Kunjungan hanya satu waktu: ${sum.zoneNotComplyCount.toLocaleString("id-ID")} dari ${sum.timestampPromotorAll.toLocaleString("id-ID")} promotor` },
          { l: `Data toko belum lengkap: ${sum.tokoNACount.toLocaleString("id-ID")} dari ${sum.totalTokoCount.toLocaleString("id-ID")} toko` },
          { l: `Durasi kerja tidak wajar: ${sum.durasiCount.toLocaleString("id-ID")} dari ${sum.absensiPromotorAll.toLocaleString("id-ID")} promotor` },
        ];
        s.addShape("roundRect", { x: 0.7, y: 5.55, w: 11.9, h: 1.55, rectRadius: 0.08, fill: { color: CARD_BG }, line: { color: LINE, width: 1 } });
        cats.forEach((c, i) => {
          s.addText(`•  ${c.l}`, { x: 1.0, y: 5.7 + i * 0.42, w: 11.3, h: 0.4, fontFace: FONT_BODY, fontSize: 12, color: INK, margin: 0 });
        });
        logo(s, false);
        pageNum(s, 5, false);
      }

      // ── Slide 5b/5c (BARU): Data Overview per Tipe (In Store / Out Store) ──
      const categoryOverviewSlide = (detail, label, accentColor, anomaliCount, totalCount, pctVal, pageN) => {
        const s = bgSlide(false);
        kicker(s, "Ringkasan Data", false);
        title(s, `Data Overview (${label})`, false);
        s.addText("Berapa Banyak yang Perlu Diperiksa Lebih Lanjut?", {
          x: 0.7, y: 1.75, w: 11.9, h: 0.4, fontFace: FONT_BODY, fontSize: 13, italic: true, color: MUTED, margin: 0,
        });

        // kartu total di kiri
        s.addShape("roundRect", { x: 0.7, y: 2.35, w: 3.15, h: 2.5, rectRadius: 0.08, fill: { color: CARD_BG }, line: { color: LINE, width: 1 } });
        s.addText(`${anomaliCount.toLocaleString("id-ID")}/${totalCount.toLocaleString("id-ID")}`, { x: 0.95, y: 2.6, w: 2.65, h: 0.8, fontFace: FONT_HEAD, fontSize: 26, bold: true, color: accentColor, margin: 0 });
        s.addText(`${label} — Perlu Diperiksa Lebih Lanjut (${pctVal}%)`, { x: 0.95, y: 3.5, w: 2.65, h: 1.0, fontFace: FONT_BODY, fontSize: 11, color: MUTED, margin: 0, lineSpacingMultiple: 1.2 });

        // 3 kartu kategori (pill merah) di kanan — "detail" sudah dihitung di luar (pakai
        // computeCategoryDetailByType yang berdiri sendiri) sebelum fungsi ini dipanggil.
        const cats = [
          { t: "Zona Waktu (< 3)", d: detail.zona },
          { t: "GPS Toko N/A", d: detail.gpsNA },
          { t: "Durasi Bermasalah", d: detail.durasi },
        ];
        const ccW = 2.75, ccGap = 0.2, ccX0 = 4.15, ccY = 2.35, ccH = 2.5;
        const fmtPct2 = (v) => (v == null ? "-" : v.toFixed(1).replace(".", ",") + "%");
        cats.forEach((c, i) => {
          const x = ccX0 + i * (ccW + ccGap);
          s.addShape("roundRect", { x, y: ccY, w: ccW, h: ccH, rectRadius: 0.08, fill: { color: CARD_BG }, line: { color: LINE, width: 1 } });
          s.addShape("roundRect", { x: x + 0.12, y: ccY + 0.15, w: ccW - 0.24, h: 0.55, rectRadius: 0.25, fill: { color: "B91C1C" }, line: { type: "none" } });
          s.addText(c.t, { x: x + 0.12, y: ccY + 0.15, w: ccW - 0.24, h: 0.55, fontFace: FONT_HEAD, fontSize: 11.5, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0 });
          const rows = [["#Promotor", c.d.promotorCount.toLocaleString("id-ID")], ["#Aktivitas", c.d.activityCount.toLocaleString("id-ID")], ["%", fmtPct2(c.d.pct)]];
          rows.forEach((r, j) => {
            const ry = ccY + 0.88 + j * 0.48;
            s.addText(r[0], { x: x + 0.15, y: ry, w: 1.3, h: 0.4, fontFace: FONT_BODY, fontSize: 10.5, bold: true, color: MUTED, valign: "middle", margin: 0 });
            s.addText(r[1], { x: x + 1.35, y: ry, w: ccW - 1.5, h: 0.4, fontFace: FONT_HEAD, fontSize: 13, bold: true, color: NAVY, valign: "middle", margin: 0 });
          });
        });

        s.addText("Angka di atas hanya mencakup promotor dengan kejadian berulang (minimal 3 kali) — bukan kejadian tunggal.", {
          x: 0.7, y: 5.15, w: 11.9, h: 0.6, fontFace: FONT_BODY, fontSize: 12, italic: true, color: MUTED, margin: 0,
        });
        logo(s, false);
        pageNum(s, pageN, false);
      };
      const detailInStore = computeCategoryDetailByType(timestampResult, absensiResult, "In Store Promotor");
      const detailOutStore = computeCategoryDetailByType(timestampResult, absensiResult, "Out Store Promotor");
      categoryOverviewSlide(detailInStore, "In Store Promotor", AMBER, sum.anomaliInStoreCount, sum.inStore, pctIn, 6);
      categoryOverviewSlide(detailOutStore, "Out Store Promotor", FUCHSIA, sum.anomaliOutStoreCount, sum.outStore, pctOut, 7);

      // ── Slide 8/9 (DIPECAH per tipe): Efisiensi & Efektivitas ──
      const efficiencySlide = (label, accentColor, ts, ab, pageN) => {
        const s = bgSlide(false);
        kicker(s, "Kedisiplinan Kerja", false);
        title(s, `Efektivitas & Efisiensi Kerja Lapangan — ${label}`, false);
        s.addShape("roundRect", { x: 0.7, y: 2.15, w: 11.9, h: 0.55, rectRadius: 0.06, fill: { color: "FFFBEB" }, line: { color: "FCD34D", width: 1 } });
        s.addText([
          { text: "Catatan:  ", options: { bold: true, color: AMBER } },
          { text: "angka berikut bukan angka penjualan, melainkan indikasi kedisiplinan dari data yang tersedia.", options: { color: INK } },
        ], { x: 1.0, y: 2.15, w: 11.3, h: 0.55, fontFace: FONT_BODY, fontSize: 11.5, valign: "middle", margin: 0 });

        const efektivitas = (ts?.attendanceRate != null && ab?.attendanceRate != null) ? (ts.attendanceRate + ab.attendanceRate) / 2 : null;
        const efisiensi = (ts?.complianceRate != null && ab?.complianceRate != null) ? (ts.complianceRate + ab.complianceRate) / 2 : null;

        // 2 blok angka besar (Efektivitas & Efisiensi) — dipersempit tingginya
        // biar ada ruang buat kotak pill breakdown di bawahnya.
        const bW = 5.6, bX0 = 0.7, bGap = 0.5, bY = 2.85, bH = 1.65;
        s.addShape("roundRect", { x: bX0, y: bY, w: bW, h: bH, rectRadius: 0.1, fill: { color: CARD_BG }, line: { color: LINE, width: 1 } });
        s.addText("Efektivitas", { x: bX0 + 0.4, y: bY + 0.2, w: bW - 0.8, h: 0.4, fontFace: FONT_HEAD, fontSize: 15, bold: true, color: INK, margin: 0 });
        s.addText(`${fmt(efektivitas)}%`, { x: bX0 + 0.4, y: bY + 0.6, w: 2.8, h: 0.9, fontFace: FONT_HEAD, fontSize: 40, bold: true, color: accentColor, margin: 0, valign: "middle" });
        s.addText("Konsistensi promotor menunjukkan aktivitas, dibandingkan hari kerja yang seharusnya.", {
          x: bX0 + 2.9, y: bY + 0.65, w: bW - 3.3, h: 0.9, fontFace: FONT_BODY, fontSize: 9.5, color: MUTED, margin: 0, lineSpacingMultiple: 1.2, valign: "middle",
        });

        const bX1 = bX0 + bW + bGap;
        s.addShape("roundRect", { x: bX1, y: bY, w: bW, h: bH, rectRadius: 0.1, fill: { color: CARD_BG }, line: { color: LINE, width: 1 } });
        s.addText("Efisiensi", { x: bX1 + 0.4, y: bY + 0.2, w: bW - 0.8, h: 0.4, fontFace: FONT_HEAD, fontSize: 15, bold: true, color: INK, margin: 0 });
        s.addText(`${fmt(efisiensi)}%`, { x: bX1 + 0.4, y: bY + 0.6, w: 2.8, h: 0.9, fontFace: FONT_HEAD, fontSize: 40, bold: true, color: accentColor, margin: 0, valign: "middle" });
        s.addText("Kesesuaian pola kerja dengan standar yang ditetapkan.", {
          x: bX1 + 2.9, y: bY + 0.65, w: bW - 3.3, h: 0.9, fontFace: FONT_BODY, fontSize: 9.5, color: MUTED, margin: 0, lineSpacingMultiple: 1.2, valign: "middle",
        });

        // 4 kotak pill (merah) — rincian sumber data di balik ke-2 angka di atas,
        // gaya sama persis kayak slide "Data Overview".
        const pills = [
          { t: "Kehadiran (Timestamp)", v: ts?.attendanceRate },
          { t: "Kehadiran (Absensi)", v: ab?.attendanceRate },
          { t: "Pola Kunjungan Sesuai", v: ts?.complianceRate },
          { t: "Durasi Kerja Wajar", v: ab?.complianceRate },
        ];
        const pW = 2.75, pGap = 0.2, pX0 = 0.7, pY = 4.75, pH = 1.75;
        pills.forEach((p, i) => {
          const x = pX0 + i * (pW + pGap);
          s.addShape("roundRect", { x, y: pY, w: pW, h: pH, rectRadius: 0.08, fill: { color: CARD_BG }, line: { color: LINE, width: 1 } });
          s.addShape("roundRect", { x: x + 0.12, y: pY + 0.15, w: pW - 0.24, h: 0.75, rectRadius: 0.25, fill: { color: "B91C1C" }, line: { type: "none" } });
          s.addText(p.t, { x: x + 0.15, y: pY + 0.15, w: pW - 0.3, h: 0.75, fontFace: FONT_HEAD, fontSize: 10.5, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0, lineSpacingMultiple: 1.05 });
          s.addText(`${fmt(p.v)}%`, { x: x + 0.15, y: pY + 1.0, w: pW - 0.3, h: 0.6, fontFace: FONT_HEAD, fontSize: 22, bold: true, color: NAVY, align: "center", margin: 0 });
        });

        logo(s, false);
        pageNum(s, pageN, false);
      };
      efficiencySlide("In Store Promotor", AMBER, inStoreTs, inStoreAb, 8);
      efficiencySlide("Out Store Promotor", FUCHSIA, outStoreTs, outStoreAb, 9);


      // ── Slide 10: Insight otomatis ──
      {
        const s = bgSlide(true);
        s.addShape("ellipse", { x: 10.5, y: -1.6, w: 4.7, h: 4.7, fill: { color: "3B2CC4" }, line: { type: "none" } });
        s.addShape("ellipse", { x: 11.9, y: -0.5, w: 2.7, h: 2.7, fill: { color: BRAND_PINK }, line: { type: "none" } });
        kicker(s, "Temuan Utama", true);
        title(s, "Kesimpulan dari Data Saat Ini", true);

        // Bandingin gap terbesar antara Kepatuhan Zona (Timestamp) vs Durasi Wajar (Absensi) per tipe
        const gapIn = (inStoreAb?.complianceRate ?? 0) - (inStoreTs?.complianceRate ?? 0);
        const gapOut = (outStoreAb?.complianceRate ?? 0) - (outStoreTs?.complianceRate ?? 0);
        const worst = gapIn >= gapOut ? { label: "In Store", ts: inStoreTs, ab: inStoreAb } : { label: "Out Store", ts: outStoreTs, ab: outStoreAb };
        const gapVal = Math.max(gapIn, gapOut);

        s.addShape("roundRect", { x: 0.7, y: 2.15, w: 11.9, h: 2.1, rectRadius: 0.1, fill: { color: "3B2CC4" }, line: { type: "none" } });
        s.addText(`${worst.label} Promotor: Durasi Kerja Wajar, Pola Kunjungan Perlu Diperbaiki`, {
          x: 1.1, y: 2.4, w: 11.1, h: 0.6, fontFace: FONT_HEAD, fontSize: 18, bold: true, color: WHITE, margin: 0,
        });
        s.addText(
          gapVal > 15
            ? `Kepatuhan durasi kerja sudah baik (${fmt(worst.ab?.complianceRate)}%). Namun kepatuhan pola kunjungan sepanjang hari masih rendah (${fmt(worst.ts?.complianceRate)}%). Artinya, persoalannya bukan pada disiplin waktu kerja, melainkan pada penyebaran kunjungan sepanjang hari yang perlu diperbaiki.`
            : `Kepatuhan durasi kerja (${fmt(worst.ab?.complianceRate)}%) dan kepatuhan pola kunjungan (${fmt(worst.ts?.complianceRate)}%) relatif seimbang — tidak terdapat kesenjangan besar pada data saat ini.`,
          { x: 1.1, y: 3.05, w: 11.1, h: 1.1, fontFace: FONT_BODY, fontSize: 13, color: ICE, margin: 0, lineSpacingMultiple: 1.3 }
        );

        s.addText("Informasi Tambahan", { x: 0.7, y: 4.4, w: 5, h: 0.35, fontFace: FONT_BODY, fontSize: 11, bold: true, color: "8892C4", charSpacing: 1, margin: 0 });
        const extra = insights.slice(0, 3);
        extra.forEach((txt, i) => {
          const y = 4.8 + i * 0.7;
          s.addShape("ellipse", { x: 0.7, y: y + 0.07, w: 0.13, h: 0.13, fill: { color: ICE }, line: { type: "none" } });
          s.addText(txt, { x: 1.05, y: y - 0.1, w: 11.4, h: 0.6, fontFace: FONT_BODY, fontSize: 12.5, color: WHITE, margin: 0 });
        });
        logo(s, true);
        pageNum(s, 10, true);
      }

      // ── Slide 11: Kesimpulan & Rekomendasi ──
      {
        const s = bgSlide(false);
        kicker(s, "Langkah Selanjutnya", false);
        title(s, "Rekomendasi Tindak Lanjut", false);
        const recs = [
          "Anomali yang ditandai adalah titik awal untuk pemeriksaan lebih lanjut, bukan keputusan final — verifikasi manual tetap diperlukan.",
          "Prioritaskan wilayah (region/cluster) dengan jumlah kejadian tertinggi — rincian dapat dilihat langsung di dashboard.",
          "Untuk mengukur efektivitas penjualan yang sesungguhnya, diperlukan data target dan pencapaian yang saat ini belum tersedia.",
          "Ke depan, penarikan data dapat diotomatisasi dari OneDrive tanpa unggah manual, menunggu persetujuan akses dari tim IT.",
        ];
        recs.forEach((r, i) => {
          const y = 2.3 + i * 1.15;
          s.addShape("roundRect", { x: 0.7, y, w: 11.9, h: 0.95, rectRadius: 0.08, fill: { color: CARD_BG }, line: { color: LINE, width: 1 } });
          s.addShape("roundRect", { x: 0.95, y: y + 0.22, w: 0.5, h: 0.5, rectRadius: 0.08, fill: { color: TEAL }, line: { type: "none" } });
          s.addText(String(i + 1), { x: 0.95, y: y + 0.22, w: 0.5, h: 0.5, fontFace: FONT_HEAD, fontSize: 16, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0 });
          s.addText(r, { x: 1.65, y, w: 10.7, h: 0.95, fontFace: FONT_BODY, fontSize: 12.5, color: INK, valign: "middle", margin: 0, lineSpacingMultiple: 1.2 });
        });
        logo(s, false);
        pageNum(s, 11, false);
      }

      await pres.writeFile({ fileName: `Dashboard-Promotor-Ringkasan-${new Date().toISOString().slice(0, 10)}.pptx` });
      setPptStatus("done");
      setTimeout(() => setPptStatus(""), 4000);
    } catch (err) {
      console.error("Gagal generate PPT:", err);
      setPptStatus("error");
    }
  }, [timestampResult, absensiResult, insights, inStoreTs, inStoreAb, outStoreTs, outStoreAb]);

  const viewToggle = (
    <div className="flex items-center justify-between gap-3 mb-3">
      <div className="flex bg-gray-100 rounded-lg p-0.5">
        {[["overview", "Overview"], ["detail", "Detail"]].map(([k, l]) => (
          <button key={k} type="button" onClick={() => setView(k)}
            className={`px-4 py-1.5 text-sm rounded-md ${view === k ? "bg-white shadow text-indigo-700 font-semibold" : "text-gray-600"}`}>{l}</button>
        ))}
      </div>
      <AskBot timestampResult={timestampResult} absensiResult={absensiResult} getTarget={getTargetNCA} scope={scopeLabel || "Nasional"} logos={{ dark: XLSMART_LOGO_TRANSPARENT_B64, light: XLSMART_LOGO_WHITE_B64 }} />
    </div>
  );

  if (view === "overview") {
    return (
      <div>
        {viewToggle}
        <OverviewView ov={overview} sum={overviewSum} onPerson={openPerson} />
        <DetailModal detail={detail} onClose={closeDetail} />
      </div>
    );
  }

  return (
    <div>
      {viewToggle}
      <div className="flex items-center justify-end gap-3 mb-2">
        {pptStatus === "done" && <span className="text-xs text-emerald-600">✅ PPT ke-download</span>}
        {pptStatus === "error" && <span className="text-xs text-red-600">❌ Gagal generate PPT</span>}
        <button
          onClick={generatePPT}
          disabled={pptStatus === "generating"}
          className="flex items-center gap-1.5 text-xs bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-300 text-white font-medium px-3 py-1.5 rounded-lg"
        >
          {pptStatus === "generating" ? "⏳ Membuat PPT..." : "📊 Export ke PPT"}
        </button>
      </div>
      <OverviewBanner absensiResult={absensiResult} timestampResult={timestampResult} onDetail={openDetail} />
      <InsightsCard insights={insights} />

      {/* Threshold GPS/Durasi — kontrol GLOBAL (dipakai kedua tipe promotor),
          jadi cuma 1 instance di sini, bukan diulang per kolom. */}
      <div className="bg-white border border-gray-200 rounded-xl px-4 py-3 mb-4 flex flex-wrap gap-3 items-center text-[0.6875rem] text-gray-500">
        <span className="font-semibold text-gray-700">Threshold:</span>
        <label className="flex items-center gap-1.5">Pendek &lt; (jam):
          <input type="number" value={shortHr} onChange={(e) => setShortHr(parseFloat(e.target.value) || 0)}
            className="w-12 bg-gray-100 border border-gray-300 rounded px-1.5 py-0.5 text-gray-800" />
        </label>
        <label className="flex items-center gap-1.5">Panjang &gt; (jam):
          <input type="number" value={longHr} onChange={(e) => setLongHr(parseFloat(e.target.value) || 0)}
            className="w-12 bg-gray-100 border border-gray-300 rounded px-1.5 py-0.5 text-gray-800" />
        </label>
        <label className="flex items-center gap-1.5">GPS (m):
          <input type="number" step="10" value={moveThresholdM} onChange={(e) => setMoveThresholdM(parseFloat(e.target.value) || 0)}
            className="w-16 bg-gray-100 border border-gray-300 rounded px-1.5 py-0.5 text-gray-800" />
        </label>
        <span className="text-gray-400 italic">Berlaku buat kedua tipe promotor (In Store &amp; Out Store), Timestamp &amp; Absensi.</span>
      </div>

      {/* ═══════ Proxy Efisiensi & Efektivitas Lapangan ═══════ */}
      <div className="bg-gradient-to-r from-indigo-50 to-white border border-indigo-200 rounded-xl p-5 mb-5">
        <div className="text-[0.6875rem] uppercase tracking-wide text-indigo-700 font-semibold mb-1">Proxy Efisiensi &amp; Efektivitas Lapangan</div>
        <div className="text-[0.6875rem] text-gray-500 mb-4">
          Ini BUKAN efektivitas penjualan/pencapaian (data pencapaian belum tersedia) — ini indikator kedisiplinan dari pola kerja yang tercatat.
          Klik kartu di bawah buat lihat rinciannya per Region.
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { label: "In Store Promotor", accent: "amber", ts: inStoreTs, ab: inStoreAb },
            { label: "Out Store Promotor", accent: "fuchsia", ts: outStoreTs, ab: outStoreAb },
          ].map(({ label, accent, ts, ab }) => {
            const efektivitas = (ts?.attendanceRate != null && ab?.attendanceRate != null) ? (ts.attendanceRate + ab.attendanceRate) / 2 : null;
            const efisiensi = (ts?.complianceRate != null && ab?.complianceRate != null) ? (ts.complianceRate + ab.complianceRate) / 2 : null;
            const fmt = (v) => (v == null ? "-" : v.toFixed(1).replace(".", ",") + "%");
            return (
              <button
                key={label}
                onClick={() => setEfficiencyDrill({ title: `Efektivitas & Efisiensi — ${label} per Region`, personRows: buildPersonMetrics(ts?.all, ab?.all) })}
                className="text-left bg-white border border-gray-200 rounded-lg p-4 hover:border-indigo-300 hover:shadow-sm transition-all"
              >
                <div className={`text-base font-bold mb-3 ${accent === "amber" ? "text-amber-700" : "text-fuchsia-700"}`}>{label}</div>

                <div className="mb-3">
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm font-semibold text-gray-900">Efektivitas</span>
                    <span className="text-2xl font-bold text-indigo-700">{fmt(efektivitas)}</span>
                  </div>
                  <div className="text-[0.6875rem] text-gray-400 mt-0.5">Rincian: {fmt(ts?.attendanceRate)} dari Timestamp, {fmt(ab?.attendanceRate)} dari Absensi</div>
                </div>

                <div className="pt-3 border-t border-gray-100">
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm font-semibold text-gray-900">Efisiensi</span>
                    <span className="text-2xl font-bold text-teal-700">{fmt(efisiensi)}</span>
                  </div>
                  <div className="text-[0.6875rem] text-gray-400 mt-0.5">Rincian: {fmt(ts?.complianceRate)} pola kunjungan sesuai, {fmt(ab?.complianceRate)} durasi wajar</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <EfficiencyDrillModal
        open={!!efficiencyDrill}
        title={efficiencyDrill?.title}
        personRows={efficiencyDrill?.personRows}
        onClose={() => setEfficiencyDrill(null)}
      />

      {/* ═══════ Efektivitas & Efisiensi Pencapaian (Data Tagging & NCA) ═══════ */}
      <div className="bg-white border border-gray-200 rounded-xl p-5 mb-5">
        <div className="text-[0.6875rem] uppercase tracking-wide text-teal-700 font-semibold mb-1">Efektivitas &amp; Efisiensi Pencapaian</div>
        <div className="text-[0.6875rem] text-gray-500 mb-4">
          Berbeda dari bagian "Proxy" di atas, penilaian ini berbasis data pencapaian aktual (Tagging &amp; NCA) — bukan pola kerja.
          Hanya promotor dengan kedua data tersebut lengkap yang dinilai.
        </div>

        {(() => {
          const pencapaianSummary = computePencapaianSummary(timestampResult, absensiResult);
          const aktivitasVsGar = computeAktivitasVsGAR(timestampResult, absensiResult);
          // FIX: sebelumnya gate ini cuma ngecek pencapaianSummary.totalDinilai
          // (yang butuh Tagging DAN NCA dua-duanya) — jadi kalau user cuma
          // punya NCA doang (tanpa Tagging), SEMUA sub-section di bawah ini
          // ikut nggak muncul, PADAHAL "Capaian NCA vs Target" dan "Aktivitas
          // vs GAR" cuma butuh NCA aja (nggak butuh Tagging). Sekarang gate-nya
          // ngecek KETIGA sumber data, biar tiap sub-section bisa muncul
          // independen sesuai data yang tersedia.
          const hasAnyData = pencapaianSummary.totalDinilai > 0 || pencapaianSummary.totalDinilaiNCA > 0 || aktivitasVsGar.totalDinilai > 0;
          if (!hasAnyData) {
            return (
              <div className="text-sm text-gray-500 bg-gray-50 border border-gray-200 rounded-lg p-4">
                Data Tagging dan/atau NCA belum tersedia untuk periode ini. Unggah kedua data tersebut melalui alat penggabung data (merger tool) agar bagian ini dapat menampilkan penilaian efektivitas dan efisiensi pencapaian secara otomatis.
              </div>
            );
          }
          return (
            <>
              {pencapaianSummary.totalDinilai > 0 && (() => {
                const { totalDinilai, buckets } = pencapaianSummary;
                const pct = (n) => totalDinilai ? ((n / totalDinilai) * 100).toFixed(1).replace(".", ",") : "0,0";
                const cards = [
                  {
                    label: "Efektif & Efisien", count: buckets.efektifEfisien, accent: "border-teal-200 bg-teal-50", textAccent: "text-teal-700",
                    rekomendasi: "Pencapaian telah memenuhi target dan kualitas registrasi tergolong baik. Direkomendasikan agar dipertahankan dan dapat dijadikan acuan bagi promotor lain.",
                  },
                {
                  label: "Efektif, Tidak Efisien", count: buckets.efektifTidakEfisien, accent: "border-amber-200 bg-amber-50", textAccent: "text-amber-700",
                  rekomendasi: "Pencapaian telah memenuhi target, namun kualitas registrasi (NCA) masih perlu diperbaiki. Direkomendasikan evaluasi terhadap proses verifikasi dan aktivasi.",
                },
                {
                  label: "Tidak Efektif, Efisien", count: buckets.tidakEfektifEfisien, accent: "border-sky-200 bg-sky-50", textAccent: "text-sky-700",
                  rekomendasi: "Kualitas registrasi sudah baik, namun pencapaian masih di bawah target. Direkomendasikan peningkatan intensitas kunjungan dan aktivitas penjualan.",
                },
                {
                  label: "Tidak Efektif & Tidak Efisien", count: buckets.tidakEfektifTidakEfisien, accent: "border-red-200 bg-red-50", textAccent: "text-red-700",
                  rekomendasi: "Pencapaian dan kualitas registrasi sama-sama berada di bawah standar. Direkomendasikan evaluasi menyeluruh dan pembinaan intensif.",
                },
              ];
              return (
                <>
                  <div className="text-sm text-gray-700 mb-3">
                    Total promotor yang dinilai: <b>{totalDinilai.toLocaleString("id-ID")}</b> orang
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {cards.map((c) => (
                      <div key={c.label} className={`border rounded-lg p-3.5 ${c.accent}`}>
                        <div className="flex items-baseline justify-between mb-1.5">
                          <span className={`text-sm font-bold ${c.textAccent}`}>{c.label}</span>
                          <span className="text-xs text-gray-500">
                            <b className="text-base text-gray-900">{c.count.toLocaleString("id-ID")}</b> orang ({pct(c.count)}%)
                          </span>
                        </div>
                        <div className="text-[0.75rem] text-gray-600 leading-relaxed">{c.rekomendasi}</div>
                      </div>
                    ))}
                  </div>
                  {buckets.baruBergabung > 0 && (
                    <div className="text-[0.75rem] text-gray-500 mt-3 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2">
                      Selain itu, terdapat <b>{buckets.baruBergabung.toLocaleString("id-ID")}</b> promotor ({pct(buckets.baruBergabung)}%) dengan status <b>Baru Bergabung</b> (masa kerja kurang dari 3 bulan) yang belum dinilai secara ketat, karena target pencapaian untuk kelompok ini masih dalam proses penentuan.
                    </div>
                  )}
                </>
              );
              })()}

              {pencapaianSummary.totalDinilaiNCA > 0 && (() => {
                    const { totalDinilaiNCA, capaianNCA, topTercapai, topBelum } = pencapaianSummary;
                    const pctNCA = (n) => totalDinilaiNCA ? ((n / totalDinilaiNCA) * 100).toFixed(1).replace(".", ",") : "0,0";
                    return (
                      <div className="mt-5 pt-4 border-t border-gray-100">
                        <div className="text-sm font-bold text-gray-800 mb-1">Capaian NCA vs Target</div>
                        <div className="text-[0.6875rem] text-gray-500 mb-3">
                          Metrik "NCA" (dari file NCA) dibandingkan target per bulan berdasarkan masa kerja: &lt;1 bulan = 75, 1–&lt;3 bulan = 120, ≥3 bulan = 150. Semua tingkat masa kerja sudah punya target, jadi semua promotor dinilai.
                        </div>
                        <div className="text-sm text-gray-700 mb-3">
                          Total promotor yang dinilai: <b>{totalDinilaiNCA.toLocaleString("id-ID")}</b> orang
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="border rounded-lg p-3.5 border-teal-200 bg-teal-50">
                            <div className="flex items-baseline justify-between mb-1.5">
                              <span className="text-sm font-bold text-teal-700">Tercapai</span>
                              <span className="text-xs text-gray-500">
                                <b className="text-base text-gray-900">{capaianNCA.tercapai.toLocaleString("id-ID")}</b> orang ({pctNCA(capaianNCA.tercapai)}%)
                              </span>
                            </div>
                            <div className="text-[0.75rem] text-gray-600 leading-relaxed">Capaian NCA sudah memenuhi atau melebihi target sesuai masa kerja. Direkomendasikan dipertahankan.</div>
                            <TopList title="Top 3 capaian tertinggi (NCA/target)" items={topTercapai} onItemClick={(it) => openPerson(it, "NCA")} />
                          </div>
                          <div className="border rounded-lg p-3.5 border-red-200 bg-red-50">
                            <div className="flex items-baseline justify-between mb-1.5">
                              <span className="text-sm font-bold text-red-700">Belum Tercapai</span>
                              <span className="text-xs text-gray-500">
                                <b className="text-base text-gray-900">{capaianNCA.belumTercapai.toLocaleString("id-ID")}</b> orang ({pctNCA(capaianNCA.belumTercapai)}%)
                              </span>
                            </div>
                            <div className="text-[0.75rem] text-gray-600 leading-relaxed">Capaian NCA masih di bawah target sesuai masa kerja. Direkomendasikan pembinaan dan pemantauan lebih lanjut.</div>
                            <TopList title="Top 3 paling jauh di bawah target (NCA/target)" items={topBelum} onItemClick={(it) => openPerson(it, "NCA")} />
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                  {(() => {
                    const aktivitasVsGar = computeAktivitasVsGAR(timestampResult, absensiResult);
                    if (aktivitasVsGar.totalDinilai === 0) return null;
                    const { totalDinilai, buckets: b2, tops: tops2 } = aktivitasVsGar;
                    const pctAG = (n) => totalDinilai ? ((n / totalDinilai) * 100).toFixed(1).replace(".", ",") : "0,0";
                    const cardsAG = [
                      {
                        label: "Aktivitas Tinggi & GAR Tinggi", count: b2.aktivitasTinggiGarTinggi, top: tops2.aktivitasTinggiGarTinggi, topTitle: "Top 3 GAR tertinggi (GAR/target · hari aktif)", accent: "border-teal-200 bg-teal-50", textAccent: "text-teal-700",
                        rekomendasi: "Rajin bekerja di lapangan dan hasilnya sesuai. Penempatan sudah tepat — pertahankan.",
                      },
                      {
                        label: "Aktivitas Tinggi, GAR Rendah", count: b2.aktivitasTinggiGarRendah, top: tops2.aktivitasTinggiGarRendah, topTitle: "Top 3 GAR paling jauh di bawah target (GAR/target · hari aktif)", accent: "border-amber-200 bg-amber-50", textAccent: "text-amber-700",
                        rekomendasi: "Rajin bekerja tapi hasilnya kurang. Sinyal kemungkinan penempatan lokasi kurang tepat, atau perlu evaluasi pendekatan kerja.",
                      },
                      {
                        label: "Aktivitas Rendah, GAR Tinggi", count: b2.aktivitasRendahGarTinggi, top: tops2.aktivitasRendahGarTinggi, topTitle: "Top 3 GAR tertinggi (GAR/target · hari aktif)", accent: "border-sky-200 bg-sky-50", textAccent: "text-sky-700",
                        rekomendasi: "Jarang tercatat aktif tapi hasilnya tetap tercapai. Perlu dicek apakah datanya lengkap, atau memang kerjanya efisien.",
                      },
                      {
                        label: "Aktivitas Rendah & GAR Rendah", count: b2.aktivitasRendahGarRendah, top: tops2.aktivitasRendahGarRendah, topTitle: "Top 3 GAR paling jauh di bawah target (GAR/target · hari aktif)", accent: "border-red-200 bg-red-50", textAccent: "text-red-700",
                        rekomendasi: "Jarang aktif dan hasil juga kurang. Perlu perhatian penuh — evaluasi menyeluruh.",
                      },
                    ];
                    return (
                      <div className="mt-5 pt-4 border-t border-gray-100">
                        <div className="text-sm font-bold text-gray-800 mb-1">Aktivitas Lapangan vs GAR</div>
                        <div className="text-[0.6875rem] text-gray-500 mb-3">
                          Membandingkan seberapa sering promotor tercatat aktif (jumlah hari ada kejadian Timestamp/Absensi, sepanjang periode data) dengan hasil GAR (dari NCA, Bulan Berjalan) — untuk melihat apakah aktivitas di lapangan sejalan dengan hasil, atau ada indikasi penempatan kurang tepat. Aktivitas Tinggi = kerja ≥{AKTIVITAS_TINGGI_THRESHOLD_HARI} hari/bulan. GAR Tinggi = memenuhi target sesuai masa kerja (75/120/150).
                        </div>
                        <div className="text-sm text-gray-700 mb-3">
                          Total promotor yang dinilai: <b>{totalDinilai.toLocaleString("id-ID")}</b> orang
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {cardsAG.map((c) => (
                            <div key={c.label} className={`border rounded-lg p-3.5 ${c.accent}`}>
                              <div className="flex items-baseline justify-between mb-1.5">
                                <span className={`text-sm font-bold ${c.textAccent}`}>{c.label}</span>
                                <span className="text-xs text-gray-500">
                                  <b className="text-base text-gray-900">{c.count.toLocaleString("id-ID")}</b> orang ({pctAG(c.count)}%)
                                </span>
                              </div>
                              <div className="text-[0.75rem] text-gray-600 leading-relaxed">{c.rekomendasi}</div>
                              <TopList title={c.topTitle} items={c.top} showDays onItemClick={(it) => openPerson(it, "GAR")} />
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })()}

                  {(() => {
                    const cek = computeCekDataGAR(timestampResult, absensiResult);
                    if (cek.total === 0) return null;
                    const bermasalah = cek.rows.length;
                    const openRule = (k) => openDetail(`Cek data GAR/NCA — ${CEK_ATURAN[k]}`, cek.rows.filter((r) => r.issues.includes(k)), CEK_DATA_COLUMNS);
                    return (
                      <div className="mt-5 pt-4 border-t border-gray-100">
                        <div className="text-sm font-bold text-gray-800 mb-1">Cek Kualitas Data GAR &amp; NCA</div>
                        <div className="text-[0.6875rem] text-gray-500 mb-3">
                          Dashboard memeriksa sendiri apakah angka tiap promotor masuk akal, pakai dua rumus yang berlaku di file sumber:
                          <b> NCA = Fresh IMEI + Good SRC</b> dan <b>GAR = NCA + Bad SRC + Unidentified IMEI</b>. Angka yang melanggar rumus patut dicek ke sumbernya.
                        </div>
                        <div className="text-sm text-gray-700 mb-3">
                          Promotor diperiksa: <b>{cek.total.toLocaleString("id-ID")}</b> orang ·{" "}
                          {bermasalah === 0 ? <b className="text-teal-700">semua konsisten ✓</b> : <b className="text-amber-700">{bermasalah.toLocaleString("id-ID")} orang ada temuan</b>}
                          {bermasalah > 0 && (
                            <button type="button" className="ml-3 text-xs text-indigo-700 underline" onClick={() => openDetail("Cek data GAR/NCA — semua temuan", cek.rows, CEK_DATA_COLUMNS)}>Lihat semua temuan</button>
                          )}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {Object.keys(CEK_ATURAN).map((k) => (
                            <button key={k} type="button" disabled={cek.counts[k] === 0} onClick={() => openRule(k)}
                              className={`text-left border rounded-lg p-3 ${cek.counts[k] === 0 ? "border-gray-200 bg-white cursor-default" : "border-amber-200 bg-amber-50 hover:bg-amber-100 cursor-pointer"}`}>
                              <div className="flex items-baseline justify-between gap-2">
                                <span className="text-[0.75rem] font-semibold text-gray-800">{CEK_ATURAN[k]}</span>
                                <span className="text-xs text-gray-500 shrink-0"><b className="text-base text-gray-900">{cek.counts[k].toLocaleString("id-ID")}</b> orang</span>
                              </div>
                              <div className="text-[0.6875rem] text-gray-500 mt-0.5">{cek.counts[k] === 0 ? "Tidak ada temuan ✓" : "Klik untuk lihat daftarnya"}</div>
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })()}
                </>
              );
            })()}
      </div>

      {/* ═══════ GRID A: bagian Timestamp (Journey) tiap tipe ═══════ */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 min-w-0 mb-5 md:divide-x md:divide-gray-200">

        {/* ── IN STORE PROMOTOR — Timestamp ── */}
        <div className="md:col-start-1 md:row-start-1 mb-3 md:mb-0 md:pr-5">
          <div className="text-base font-bold text-amber-700 mb-1">In Store Promotor</div>
          <div className="text-base font-bold text-gray-900 mb-0.5">Timestamp (Journey)</div>
          <div className="text-[0.6875rem] text-gray-500 mb-2">{inStoreTs?.uniqueCoverage.toLocaleString("id-ID") ?? 0} promotor, {inStoreTs?.total.toLocaleString("id-ID") ?? 0} aktivitas</div>
          {inStoreTs ? (
            <div className="grid grid-cols-2 gap-2.5">
              <StatCard icon={AlertTriangle} label="#Absensi <3x/hari" value={inStoreTs.anomalyCounts.zone} tone="indigo"
                onClick={() => openDetail("In Store — Timestamp — Absensi <3x/hari", inStoreTs.flagged.filter((v) => v.zoneNotCompliant), TIMESTAMP_COLUMNS)}
                exportRows={inStoreTs.flagged.filter((v) => v.zoneNotCompliant)} exportColumns={TIMESTAMP_COLUMNS} exportFilename="instore-timestamp-absensi-kurang-3x" />
              <StatCard icon={MapPin} label="#Toko GPS N/A" value={inStoreTs.anomalyCounts.noOutletData} tone="pink"
                onClick={() => openDetail("In Store — Timestamp — GPS Toko N/A", inStoreTs.flagged.filter((v) => v.noOutletData), TIMESTAMP_COLUMNS)}
                exportRows={inStoreTs.flagged.filter((v) => v.noOutletData)} exportColumns={TIMESTAMP_COLUMNS} exportFilename="instore-timestamp-gps-toko-na" />
            </div>
          ) : <div className="text-xs text-gray-400 text-center py-10 border border-dashed border-gray-200 rounded-xl">Tidak ada data</div>}
        </div>

        {/* ── OUT STORE PROMOTOR — Timestamp ── */}
        <div className="md:col-start-2 md:row-start-1 mb-3 md:mb-0 md:pl-5">
          <div className="text-base font-bold text-fuchsia-700 mb-1">Out Store Promotor</div>
          <div className="text-base font-bold text-gray-900 mb-0.5">Timestamp (Journey)</div>
          <div className="text-[0.6875rem] text-gray-500 mb-2">{outStoreTs?.uniqueCoverage.toLocaleString("id-ID") ?? 0} promotor, {outStoreTs?.total.toLocaleString("id-ID") ?? 0} aktivitas</div>
          {outStoreTs ? (
            <div className="grid grid-cols-2 gap-2.5">
              <StatCard icon={AlertTriangle} label="#Absensi <3x/hari" value={outStoreTs.anomalyCounts.zone} tone="indigo"
                onClick={() => openDetail("Out Store — Timestamp — Absensi <3x/hari", outStoreTs.flagged.filter((v) => v.zoneNotCompliant), TIMESTAMP_COLUMNS)}
                exportRows={outStoreTs.flagged.filter((v) => v.zoneNotCompliant)} exportColumns={TIMESTAMP_COLUMNS} exportFilename="outstore-timestamp-absensi-kurang-3x" />
            </div>
          ) : <div className="text-xs text-gray-400 text-center py-10 border border-dashed border-gray-200 rounded-xl">Tidak ada data</div>}
        </div>

        <div className="md:col-start-1 md:pr-5 md:row-start-2 mb-3 md:mb-0">
          <Panel title="Tren Anomali per Tanggal — In Store (Timestamp, by Activity ID)" height={160} exportData={inStoreTs?.byDate} exportFilename="instore-timestamp-tren-tanggal">
            {inStoreTs && (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={inStoreTs.byDate}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="date" stroke="#6b7280" fontSize={9} />
                  <YAxis stroke="#6b7280" fontSize={10} />
                  <Tooltip contentStyle={{ background: "#ffffff", border: "1px solid #d1d5db", fontSize: 11 }} />
                  <Line type="monotone" dataKey="anomali" stroke="#f59e0b" strokeWidth={2}
                    dot={{ r: 3, cursor: "pointer" }}
                    activeDot={{ r: 6, cursor: "pointer", onClick: (_, p) => openDetail(`In Store — Timestamp — ${p.payload.date}`, inStoreTs.flagged.filter((v) => v.date === p.payload.date), TIMESTAMP_COLUMNS) }}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </Panel>
        </div>
        <div className="md:col-start-2 md:pl-5 md:row-start-2 mb-3 md:mb-0">
          <Panel title="Tren Anomali per Tanggal — Out Store (Timestamp, by Activity ID)" height={160} exportData={outStoreTs?.byDate} exportFilename="outstore-timestamp-tren-tanggal">
            {outStoreTs && (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={outStoreTs.byDate}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="date" stroke="#6b7280" fontSize={9} />
                  <YAxis stroke="#6b7280" fontSize={10} />
                  <Tooltip contentStyle={{ background: "#ffffff", border: "1px solid #d1d5db", fontSize: 11 }} />
                  <Line type="monotone" dataKey="anomali" stroke="#d946ef" strokeWidth={2}
                    dot={{ r: 3, cursor: "pointer" }}
                    activeDot={{ r: 6, cursor: "pointer", onClick: (_, p) => openDetail(`Out Store — Timestamp — ${p.payload.date}`, outStoreTs.flagged.filter((v) => v.date === p.payload.date), TIMESTAMP_COLUMNS) }}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </Panel>
        </div>

        <div className="md:col-start-1 md:pr-5 md:row-start-3 mb-3 md:mb-0">
          <Leaderboard title="Top 5 Anomali — In Store (Timestamp)" data={inStoreTs?.topOffenders || []} tone="teal"
            onItemClick={(d) => openDetail(`In Store — Timestamp — ${d.name}`, (inStoreTs?.flagged || []).filter((v) => v.employee_name === d.name), TIMESTAMP_COLUMNS)}
            exportFilename="instore-timestamp-leaderboard" />
        </div>
        <div className="md:col-start-2 md:pl-5 md:row-start-3 mb-3 md:mb-0">
          <Leaderboard title="Top 5 Anomali — Out Store (Timestamp)" data={outStoreTs?.topOffenders || []} tone="indigo"
            onItemClick={(d) => openDetail(`Out Store — Timestamp — ${d.name}`, (outStoreTs?.flagged || []).filter((v) => v.employee_name === d.name), TIMESTAMP_COLUMNS)}
            exportFilename="outstore-timestamp-leaderboard" />
        </div>

        <div className="md:col-start-1 md:pr-5 md:row-start-4">
          <div className="text-[0.6875rem] text-gray-500 mb-2">Detail ter-flag In Store — Timestamp ({inStoreTs?.flagged.length ?? 0}/{inStoreTs?.total ?? 0})</div>
          <FlaggedTable rows={inStoreTs?.flagged || []} columns={TIMESTAMP_COLUMNS} exportFilename="instore-timestamp-detail-anomali" />
        </div>
        <div className="md:col-start-2 md:pl-5 md:row-start-4">
          <div className="text-[0.6875rem] text-gray-500 mb-2">Detail ter-flag Out Store — Timestamp ({outStoreTs?.flagged.length ?? 0}/{outStoreTs?.total ?? 0})</div>
          <FlaggedTable rows={outStoreTs?.flagged || []} columns={TIMESTAMP_COLUMNS} exportFilename="outstore-timestamp-detail-anomali" />
        </div>
      </div>

      {/* ═══════ GRID B: bagian Absensi (Attendance) tiap tipe ═══════ */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 min-w-0 mt-10 pt-6 border-t-2 border-gray-200 md:divide-x md:divide-gray-200">

        <div className="md:col-start-1 md:pr-5 md:row-start-1 mb-3 md:mb-0">
          <div className="text-base font-bold text-gray-900 mb-0.5">Absensi (Attendance)</div>
          <div className="text-[0.6875rem] text-gray-500 mb-2">{inStoreAb?.uniqueCoverage.toLocaleString("id-ID") ?? 0} promotor, {inStoreAb?.total.toLocaleString("id-ID") ?? 0} shift</div>
          {inStoreAb ? (
            <div className="grid grid-cols-2 gap-2.5">
              <StatCard icon={MapPin} label="#Toko GPS N/A" value={inStoreAb.anomalyCounts.gpsNoOutlet} tone="pink"
                onClick={() => openDetail("In Store — Absensi — GPS Toko N/A", inStoreAb.flagged.filter((s) => s.noOutletData), ABSENSI_COLUMNS)}
                exportRows={inStoreAb.flagged.filter((s) => s.noOutletData)} exportColumns={ABSENSI_COLUMNS} exportFilename="instore-absensi-gps-toko-na" />
              <StatCard icon={Clock} label="Durasi Bermasalah (Pendek/Panjang/No-Checkout)" value={inStoreAb.anomalyCounts.duration} tone="indigo"
                onClick={() => openDetail("In Store — Absensi — Durasi Bermasalah", inStoreAb.flagged.filter((s) => s.durationIssue), ABSENSI_COLUMNS)}
                exportRows={inStoreAb.flagged.filter((s) => s.durationIssue)} exportColumns={ABSENSI_COLUMNS} exportFilename="instore-absensi-durasi-bermasalah" />
            </div>
          ) : <div className="text-xs text-gray-400 text-center py-10 border border-dashed border-gray-200 rounded-xl">Tidak ada data</div>}
        </div>
        <div className="md:col-start-2 md:pl-5 md:row-start-1 mb-3 md:mb-0">
          <div className="text-base font-bold text-gray-900 mb-0.5">Absensi (Attendance)</div>
          <div className="text-[0.6875rem] text-gray-500 mb-2">{outStoreAb?.uniqueCoverage.toLocaleString("id-ID") ?? 0} promotor, {outStoreAb?.total.toLocaleString("id-ID") ?? 0} shift</div>
          {outStoreAb ? (
            <div className="grid grid-cols-2 gap-2.5">
              <StatCard icon={Clock} label="Durasi Bermasalah (Pendek/Panjang/No-Checkout)" value={outStoreAb.anomalyCounts.duration} tone="indigo"
                onClick={() => openDetail("Out Store — Absensi — Durasi Bermasalah", outStoreAb.flagged.filter((s) => s.durationIssue), ABSENSI_COLUMNS)}
                exportRows={outStoreAb.flagged.filter((s) => s.durationIssue)} exportColumns={ABSENSI_COLUMNS} exportFilename="outstore-absensi-durasi-bermasalah" />
            </div>
          ) : <div className="text-xs text-gray-400 text-center py-10 border border-dashed border-gray-200 rounded-xl">Tidak ada data</div>}
        </div>

        <div className="md:col-start-1 md:pr-5 md:row-start-2 mb-3 md:mb-0">
          <Panel title="Tren Anomali per Tanggal — In Store (Absensi, by Activity ID)" height={160} exportData={inStoreAb?.byDate} exportFilename="instore-absensi-tren-tanggal">
            {inStoreAb && (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={inStoreAb.byDate}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="date" stroke="#6b7280" fontSize={9} />
                  <YAxis stroke="#6b7280" fontSize={10} />
                  <Tooltip contentStyle={{ background: "#ffffff", border: "1px solid #d1d5db", fontSize: 11 }} />
                  <Line type="monotone" dataKey="anomali" stroke="#f59e0b" strokeWidth={2}
                    dot={{ r: 3, cursor: "pointer" }}
                    activeDot={{ r: 6, cursor: "pointer", onClick: (_, p) => openDetail(`In Store — Absensi — ${p.payload.date}`, inStoreAb.flagged.filter((s) => s.date === p.payload.date), ABSENSI_COLUMNS) }}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </Panel>
        </div>
        <div className="md:col-start-2 md:pl-5 md:row-start-2 mb-3 md:mb-0">
          <Panel title="Tren Anomali per Tanggal — Out Store (Absensi, by Activity ID)" height={160} exportData={outStoreAb?.byDate} exportFilename="outstore-absensi-tren-tanggal">
            {outStoreAb && (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={outStoreAb.byDate}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="date" stroke="#6b7280" fontSize={9} />
                  <YAxis stroke="#6b7280" fontSize={10} />
                  <Tooltip contentStyle={{ background: "#ffffff", border: "1px solid #d1d5db", fontSize: 11 }} />
                  <Line type="monotone" dataKey="anomali" stroke="#d946ef" strokeWidth={2}
                    dot={{ r: 3, cursor: "pointer" }}
                    activeDot={{ r: 6, cursor: "pointer", onClick: (_, p) => openDetail(`Out Store — Absensi — ${p.payload.date}`, outStoreAb.flagged.filter((s) => s.date === p.payload.date), ABSENSI_COLUMNS) }}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </Panel>
        </div>

        <div className="md:col-start-1 md:pr-5 md:row-start-3 mb-3 md:mb-0">
          <Leaderboard title="Top 5 Anomali — In Store (Absensi)" data={inStoreAb?.topOffenders || []} tone="teal"
            onItemClick={(d) => openDetail(`In Store — Absensi — ${d.name}`, (inStoreAb?.flagged || []).filter((s) => s.employee_name === d.name), ABSENSI_COLUMNS)}
            exportFilename="instore-absensi-leaderboard" />
        </div>
        <div className="md:col-start-2 md:pl-5 md:row-start-3 mb-3 md:mb-0">
          <Leaderboard title="Top 5 Anomali — Out Store (Absensi)" data={outStoreAb?.topOffenders || []} tone="indigo"
            onItemClick={(d) => openDetail(`Out Store — Absensi — ${d.name}`, (outStoreAb?.flagged || []).filter((s) => s.employee_name === d.name), ABSENSI_COLUMNS)}
            exportFilename="outstore-absensi-leaderboard" />
        </div>

        <div className="md:col-start-1 md:pr-5 md:row-start-4">
          <div className="text-[0.6875rem] text-gray-500 mb-2">Detail ter-flag In Store — Absensi ({inStoreAb?.flagged.length ?? 0}/{inStoreAb?.total ?? 0})</div>
          <FlaggedTable rows={inStoreAb?.flagged || []} columns={ABSENSI_COLUMNS} exportFilename="instore-absensi-detail-anomali" />
        </div>
        <div className="md:col-start-2 md:pl-5 md:row-start-4">
          <div className="text-[0.6875rem] text-gray-500 mb-2">Detail ter-flag Out Store — Absensi ({outStoreAb?.flagged.length ?? 0}/{outStoreAb?.total ?? 0})</div>
          <FlaggedTable rows={outStoreAb?.flagged || []} columns={ABSENSI_COLUMNS} exportFilename="outstore-absensi-detail-anomali" />
        </div>
      </div>

      <DetailModal detail={detail} onClose={closeDetail} />
    </div>
  );
}

// ───────────────────────── root ─────────────────────────

// Kalau ada error nggak ketangkep pas ngitung/nge-render dashboard (misal
// ada baris data dengan format yang nggak terduga), React DEFAULT-nya bakal
// unmount SELURUH pohon komponen -> halaman jadi blank total tanpa info
// apapun. Error boundary ini nangkep error itu, nampilin pesan yang jelas
// (+ detail teknis biar bisa di-screenshot & dikirim buat debug) daripada
// cuma layar kosong.
class DashboardErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, info) {
    console.error("Dashboard crashed:", error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
          <div className="max-w-lg w-full bg-white border border-red-200 rounded-xl p-6">
            <div className="text-red-600 font-bold text-lg mb-1">Terjadi kesalahan saat memproses data</div>
            <div className="text-sm text-gray-600 mb-4">
              Kemungkinan ada baris data dengan format yang tidak terduga. Screenshot detail teknis di bawah dan kirimkan untuk diperbaiki.
            </div>
            <pre className="text-left text-[0.6875rem] bg-gray-100 rounded p-3 overflow-auto max-h-64 whitespace-pre-wrap">
              {String(this.state.error?.stack || this.state.error?.message || this.state.error)}
            </pre>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700"
            >
              Muat Ulang Halaman
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function Dashboard() {
  const [page, setPage] = useState("upload");
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Matiin loading overlay SETELAH konten dashboard yang berat itu selesai
  // di-render & commit (bukan bareng pas setPage dipanggil) — biar overlay-nya
  // beneran nutupin durasi hitungan berat, bukan ilang duluan sebelum konten
  // aslinya siap ditampilin.
  useEffect(() => {
    if (page === "dashboard") setIsTransitioning(false);
  }, [page]);
  const [showGlossary, setShowGlossary] = useState(false);

  // Tiap file disimpan terpisah (id, nama, baris) biar bisa dihapus satu-satu.
  const [loadedFiles, setLoadedFiles] = useState([]);
  const rawRows = useMemo(() => {
    if (loadedFiles.length === 0) return null;
    const out = [];
    loadedFiles.forEach((f) => { for (let i = 0; i < f.rows.length; i++) out.push(f.rows[i]); });
    return out;
  }, [loadedFiles]);

  // Rekonsiliasi: ID unik di file vs yang dihitung sebagai "Total Promotor" (hanya In/Out Store & bukan Non-Active/Terminate).
  const recon = useMemo(() => {
    if (!rawRows) return null;
    const per = new Map();
    for (let i = 0; i < rawRows.length; i++) {
      const r = rawRows[i];
      const id = String(r["Employee ID"] ?? "").trim();
      if (!id || id === "-") { per.set("", per.get("") || { empty: true }); continue; }
      let e = per.get(id);
      if (!e) { e = { type: "Lainnya", term: false, seen: false }; per.set(id, e); }
      const t = classifyPromotorType(getPosition(r));
      if (t !== "Lainnya") e.type = t;
      if (isTerminatedStatus(getStatus(r))) e.term = true;
    }
    // baris per tipe — sama dengan cara baca pivot Excel (Count of Region per In/Out Store)
    const barisTipe = { "In Store Promotor": 0, "Out Store Promotor": 0, Lainnya: 0 };
    const barisJenis = {};
    for (let i = 0; i < rawRows.length; i++) {
      const r = rawRows[i];
      barisTipe[classifyPromotorType(getPosition(r))]++;
      const rt = String(r["Record_Type"] || "-");
      barisJenis[rt] = (barisJenis[rt] || 0) + 1;
    }
    let counted = 0, role = 0, nonAct = 0;
    per.forEach((e, id) => {
      if (id === "") return;
      if (e.type === "Lainnya") role++;
      else if (e.term) nonAct++;
      else counted++;
    });
    return { rows: rawRows.length, unik: per.size - (per.has("") ? 1 : 0), kosong: per.has(""), counted, role, nonAct, barisTipe, barisJenis };
  }, [rawRows]);

  const [moveThresholdM, setMoveThresholdM] = useState(100);
  const [shortHr, setShortHr] = useState(4);
  const [longHr, setLongHr] = useState(14);

  const onFiles = useCallback(async (files) => {
    const parsedPerFile = await Promise.all(files.map((f) => parseAnyFile(f)));
    const stamp = Date.now();
    const added = files.map((f, i) => ({ id: stamp + "-" + i + "-" + Math.random().toString(36).slice(2, 7), name: f.name, rows: parsedPerFile[i] }));
    setLoadedFiles((prev) => prev.concat(added));
  }, []);
  const onRemoveFile = useCallback((id) => setLoadedFiles((prev) => prev.filter((f) => f.id !== id)), []);
  const onClearFiles = useCallback(() => setLoadedFiles([]), []);

  const { absensi: absensiDataAll, timestamp: timestampDataAll } = useMemo(
    () => (rawRows ? splitByRecordType(rawRows) : { absensi: null, timestamp: null }),
    [rawRows]
  );

  // Region/Cluster filter — national view by default ("Semua"), drills down
  // using Region_DOP/Cluster_DOP (present once the merger has been re-run
  // with the version that keeps these columns from the DOP source).
  const [selectedRegion, setSelectedRegion] = useState("Semua");
  const [selectedCluster, setSelectedCluster] = useState("Semua");
  const [selectedStatus, setSelectedStatus] = useState("Semua");

  const rowIsActive = (r) => {
    const s = String(r["Employment Status_HR"] ?? r["Status_DOP"] ?? "").trim().toLowerCase();
    return s === "active";
  };
  const matchesStatus = (r) => {
    if (selectedStatus === "Semua") return true;
    if (selectedStatus === "Active") return rowIsActive(r);
    return !rowIsActive(r); // "Non-Active"
  };

  // Only surface Region/Cluster values with a meaningful amount of data —
  // filters out stray typo/inconsistent entries (e.g. "Central" alongside
  // "CENTRAL JAVA") that only ever have a handful of rows.
  const MIN_GROUP_SIZE = 3;
  const groupOptionsByCount = (rows, key, capsOnly = false) => {
    const idsByValue = new Map();
    rows.forEach((r) => {
      const value = r[key];
      if (!value) return;
      if (!idsByValue.has(value)) idsByValue.set(value, new Set());
      const id = r["Employee ID"];
      if (id) idsByValue.get(value).add(id);
    });
    return [...idsByValue.entries()]
      .filter(([, ids]) => ids.size >= MIN_GROUP_SIZE)
      // Canonical Region/Cluster values in this data are written ALL CAPS
      // (e.g. "CENTRAL JAVA", "KALIMANTAN"). Inconsistent Title-Case
      // duplicates (e.g. "Central", "Kalimantan") are stray/typo entries —
      // filter them out rather than guessing by name.
      // Filter huruf besar HANYA untuk Region. Nama Cluster asli memang campuran ("JB-Jakarta", "NS-Medan Dairi"),
      // dulu ikut tersaring sehingga cuma cluster yang semua huruf besar (BN-NTB, BN-NTT, NS-NAD) yang muncul.
      .filter(([value]) => !capsOnly || value === value.toUpperCase())
      .map(([value]) => value)
      .sort();
  };

  const regionOptions = useMemo(() => {
    if (!rawRows) return [];
    return groupOptionsByCount(rawRows, "Region_DOP", true);
  }, [rawRows]);

  const clusterOptions = useMemo(() => {
    if (!rawRows) return [];
    const scoped = selectedRegion === "Semua" ? rawRows : rawRows.filter((r) => r["Region_DOP"] === selectedRegion);
    return groupOptionsByCount(scoped, "Cluster_DOP");
  }, [rawRows, selectedRegion]);

  const timestampData = useMemo(() => {
    if (!timestampDataAll) return null;
    return timestampDataAll.filter((r) =>
      (selectedRegion === "Semua" || r["Region_DOP"] === selectedRegion) &&
      (selectedCluster === "Semua" || r["Cluster_DOP"] === selectedCluster) &&
      matchesStatus(r)
    );
  }, [timestampDataAll, selectedRegion, selectedCluster, selectedStatus]);

  const absensiData = useMemo(() => {
    if (!absensiDataAll) return null;
    return absensiDataAll.filter((r) =>
      (selectedRegion === "Semua" || r["Region_DOP"] === selectedRegion) &&
      (selectedCluster === "Semua" || r["Cluster_DOP"] === selectedCluster) &&
      matchesStatus(r)
    );
  }, [absensiDataAll, selectedRegion, selectedCluster, selectedStatus]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 overflow-x-hidden">
      {isTransitioning && (
        <div className="fixed inset-0 bg-white/90 z-[100] flex flex-col items-center justify-center gap-3">
          <div className="w-10 h-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
          <div className="text-sm text-gray-600">Memproses data, mohon tunggu sebentar...</div>
        </div>
      )}
      <div className="max-w-[88rem] mx-auto px-4 py-6 w-full min-w-0">
        <div className="flex items-center justify-between mb-1">
          <h1 className="text-xl font-bold">Dashboard Anomali Lapangan</h1>
          <div className="flex items-center gap-3">
            {page === "dashboard" && (
              <button onClick={() => setShowGlossary(true)} className="flex items-center gap-1.5 text-xs text-teal-700 hover:text-teal-900 font-medium">
                📖 Kamus Istilah
              </button>
            )}
            {page === "dashboard" && (
              <button onClick={() => setPage("upload")} className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-800">
                <ArrowLeft className="w-3.5 h-3.5" /> Upload
              </button>
            )}
          </div>
        </div>
        <p className="text-sm text-gray-500 mb-6">
          {page === "upload"
            ? "Upload 1 file hasil Data Merger (CSV/XLSX/JSON) untuk mulai analisis."
            : "Klik angka atau chart untuk lihat detail. Signal: zona absen (Timestamp), GPS, status employment, durasi kerja (Absensi)."}
        </p>

        {page === "upload" ? (
          <UploadPage
            files={loadedFiles}
            onFiles={onFiles}
            onRemove={onRemoveFile}
            onClearAll={onClearFiles}
            onGoDashboard={() => {
              // Ngitung dashboard (processTimestamp/processAbsensi/dst) itu
              // BERAT di dataset gede (ratusan ribu baris) dan jalan blocking
              // dalam 1 render React — kalau langsung setPage("dashboard"),
              // browser nggak sempet nge-paint APAPUN (termasuk loading state)
              // sampai semua hitungan selesai, jadi kesannya "halaman nggak
              // muncul-muncul". Fix: tampilin loading state DULU, kasih jeda
              // 1 tick (via setTimeout) biar itu sempet ke-paint, baru abis
              // itu trigger transisi berat yang sebenarnya. isTransitioning
              // BARU dimatiin lewat useEffect di bawah, setelah render berat
              // itu selesai commit — biar spinner-nya tetep keliatan selama
              // proses beratnya jalan, bukan ilang duluan.
              setIsTransitioning(true);
              setTimeout(() => setPage("dashboard"), 50);
            }}
            canGo={!!rawRows && rawRows.length > 0}
          />
        ) : (
          <>
            {rawRows && (
              <div className="flex flex-wrap items-center gap-3 mb-4 bg-white border border-gray-200 rounded-xl px-4 py-3">
                <span className="text-[0.6875rem] font-semibold text-gray-500 uppercase tracking-wide">Tampilan:</span>
                {regionOptions.length > 0 && (
                  <>
                    <label className="flex items-center gap-1.5 text-xs text-gray-700">
                      Region:
                      <select
                        value={selectedRegion}
                        onChange={(e) => { setSelectedRegion(e.target.value); setSelectedCluster("Semua"); }}
                        className="bg-gray-100 border border-gray-300 rounded px-2 py-1 text-gray-800"
                      >
                        <option value="Semua">Semua (Nasional)</option>
                        {regionOptions.map((r) => <option key={r} value={r}>{r}</option>)}
                      </select>
                    </label>
                    <label className="flex items-center gap-1.5 text-xs text-gray-700">
                      Cluster:
                      <select
                        value={selectedCluster}
                        onChange={(e) => setSelectedCluster(e.target.value)}
                        className="bg-gray-100 border border-gray-300 rounded px-2 py-1 text-gray-800"
                      >
                        <option value="Semua">Semua Cluster</option>
                        {clusterOptions.map((c) => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </label>
                  </>
                )}
                <label className="flex items-center gap-1.5 text-xs text-gray-700">
                  Status:
                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="bg-gray-100 border border-gray-300 rounded px-2 py-1 text-gray-800"
                  >
                    <option value="Semua">Semua Status</option>
                    <option value="Active">Active</option>
                    <option value="Non-Active">Non-Active</option>
                  </select>
                </label>
                {(selectedRegion !== "Semua" || selectedCluster !== "Semua" || selectedStatus !== "Semua") && (
                  <button
                    type="button"
                    onClick={() => { setSelectedRegion("Semua"); setSelectedCluster("Semua"); setSelectedStatus("Semua"); }}
                    className="text-[0.6875rem] text-teal-700 hover:underline"
                  >
                    Reset ke Nasional
                  </button>
                )}
              </div>
            )}
            {recon && (
              <div className="text-xs text-gray-600 bg-sky-50 border border-sky-200 rounded-lg px-3 py-2 mb-3 leading-relaxed">
                <b className="text-gray-800">Kenapa jumlah promotor yang terbaca {recon.counted.toLocaleString("id-ID")}?</b>{" "}
                File berisi {recon.rows.toLocaleString("id-ID")} baris dengan {recon.unik.toLocaleString("id-ID")} Employee ID unik.
                Yang dihitung hanya promotor In Store / Out Store yang tidak Non-Active, sehingga{" "}
                {recon.role > 0 && <>{recon.role.toLocaleString("id-ID")} ID tidak dihitung karena posisinya bukan In/Out Store (SPV, Canvasser, atau posisi kosong); </>}
                {recon.nonAct > 0 && <>{recon.nonAct.toLocaleString("id-ID")} ID tidak dihitung karena statusnya Non-Active/Terminate/Resign; </>}
                {recon.role === 0 && recon.nonAct === 0 && <>semua ID memenuhi syarat; </>}
                {recon.kosong && <>baris tanpa Employee ID diabaikan; </>}
                {recon.unik.toLocaleString("id-ID")} − {(recon.role + recon.nonAct).toLocaleString("id-ID")} = <b>{recon.counted.toLocaleString("id-ID")}</b>.
                <div className="mt-1">
                  <b className="text-gray-800">Jumlah BARIS ≠ jumlah promotor:</b> satu promotor punya banyak baris (satu per aktivitas/hari).{" "}
                  Baris per jenis: {Object.entries(recon.barisJenis).map(([k, v]) => `${k} ${v.toLocaleString("id-ID")}`).join(", ")}.{" "}
                  Baris per tipe: In Store {recon.barisTipe["In Store Promotor"].toLocaleString("id-ID")}, Out Store {recon.barisTipe["Out Store Promotor"].toLocaleString("id-ID")}
                  {recon.barisTipe["Lainnya"] > 0 ? `, lainnya ${recon.barisTipe["Lainnya"].toLocaleString("id-ID")}` : ""}.{" "}
                  Ini yang sebanding dengan pivot Excel Anda (Count of Region); sedangkan "Total Promotor" menghitung orang unik.
                </div>
                {(selectedRegion !== "Semua" || selectedCluster !== "Semua" || selectedStatus !== "Semua") && <> Angka di kartu di bawah mengikuti filter Region/Cluster/Status yang sedang dipilih, jadi bisa lebih kecil.</>}
              </div>
            )}
            <DashboardErrorBoundary>
              <DashboardPage
                timestampData={timestampData}
                absensiData={absensiData} moveThresholdM={moveThresholdM} setMoveThresholdM={setMoveThresholdM}
                shortHr={shortHr} setShortHr={setShortHr} longHr={longHr} setLongHr={setLongHr}
                scopeLabel={[selectedRegion !== "Semua" && `Region ${selectedRegion}`, selectedCluster !== "Semua" && `Cluster ${selectedCluster}`, selectedStatus !== "Semua" && `Status ${selectedStatus}`].filter(Boolean).join(", ") || "Nasional"}
              />
            </DashboardErrorBoundary>
          </>
        )}
        <div className="text-center text-[0.625rem] text-gray-300 mt-8">Dashboard v164</div>
      </div>
      <GlossaryModal open={showGlossary} onClose={() => setShowGlossary(false)} />
    </div>
  );
}
