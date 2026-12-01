# LCA — Lean Construction Assessment
Research prototype v0.1.1 — instrumen revisi sebelum validasi pakar.

## Cara menjalankan
Buka `index.html` pada browser modern setelah mengekstrak seluruh file. Tidak perlu instalasi, akun, API, CDN, atau koneksi internet. Alternatif untuk development: `python -m http.server 8000` dari folder ini, kemudian buka `http://localhost:8000`.

## Publikasi GitHub Pages
1. Buat repository baru (misalnya `lca-assessment`). Pastikan instrumen boleh dipublikasikan terlebih dahulu.
2. Unggah **isi** folder/ZIP ini ke root repository, termasuk `index.html`, `style.css`, `instrument.js`, `app.js`, dan `.nojekyll`.
3. Commit ke branch `main`. Buka Settings → Pages → Build and deployment → Source: Deploy from a branch → `main` / `(root)` → Save.
4. Buka alamat yang muncul di Settings → Pages. URL biasanya `https://USERNAME.github.io/lca-assessment/` (contoh pola, bukan alamat live).

GitHub Pages adalah hosting statis. Jangan commit backup, data proyek asli, data responden, atau hasil pilot test ke repository. Situs publik membuka akses terhadap source dan seluruh instrumen. Untuk penelitian yang belum boleh dipublikasikan, gunakan versi lokal.

## Fitur
- Overview, User Guide & SOP, Project Profile, Lean Assessment, Scoring & Dashboard, Recommendation Matrix, Summary Report.
- 6 dimensi × 3 tools × 5 statement = 90 statement. Skala 1–5, comment dan evidence (referensi teks, bukan unggahan foto).
- Autosave localStorage (bergantung izin browser), backup/import JSON, reset dengan konfirmasi. Satu assessment aktif per browser/origin; gunakan backup terpisah untuk proyek berbeda. Tidak ada database terpusat, akun, sinkronisasi, atau pengiriman data ke server.
- Dashboard dengan tool score, dimension score, overall score, kategori, radar dan bar chart, dimensi tertinggi/terendah (termasuk seri).
- Rekomendasi untuk skor 1–3, urut dari terendah; skor 4–5 dipertahankan. Filter dimensi.
- Report: print/Save as PDF dari browser; ekspor .xlsx (snapshot nilai dengan 5 sheet, bukan workbook formula). JSON untuk mengembalikan sesi yang dapat diedit.

## Metodologi dan asumsi sementara
- Instrumen: `Pasted text.txt` dari pengguna, seluruh 90 statement sesuai kode. Spasi awal/akhir dibersihkan; prefix ganda `PE-DHM-1 — ` dihapus dari teks karena kode sudah ditampilkan terpisah. Substansi tidak diubah.
- SOP dan profil mengikuti `Framework Assessment Output.xlsx`. Skala mengacu pada deskripsi SOP, bukan hanya label skor.
- Equal weighting. Tool = mean 5 statement; dimensi = mean 3 tool (ekuivalen mean 15 statement); overall = mean 6 dimensi. Grup baru dinilai jika seluruh item di grup itu terisi; skor kosong bukan 0. Belum ada N/A (perlu keputusan pakar).
- Kategori mengikuti teks SOP, bukan formula lookup Excel yang referensinya tidak selaras dengan baris tabel: 1.00–1.80 Critical, 1.81–2.60 Poor, 2.61–3.40 Fair, 3.41–4.20 Good, 4.21–5.00 Excellent. Klasifikasi memakai pembulatan 2 desimal; lower bound 1 sesuai skala input. Persentase capaian = overall/5; progress pengisian = jumlah terisi/90.
- Seluruh 90 rekomendasi dirumuskan kembali sebagai draf dari statement revisi, bukan rekomendasi pakar atau hasil telaah pustaka baru. Validasi substansi, relevansi per tahap proyek, kategori, bobot, opsi N/A, dan rekomendasi sebelum rilis final.
- Tidak membawa contoh profil/skor lama ke aplikasi; sesi awal kosong.

## Struktur kode
- `index.html`: kerangka halaman dan navigasi
- `style.css`: desain responsif serta print stylesheet
- `instrument.js`: array 90 item (dimension, tool, code, statement, recommendation)
- `app.js`: scoring, render UI, autosave, impor/ekspor, dan logika report

Setelah validasi: revisi `instrument.js` dan aturan pada `app.js` bila perlu. Pertahankan kode item yang tidak berubah; gunakan versi dan storage key baru jika isi instrumen berubah agar skor versi sebelumnya tidak dianggap sebagai hasil versi baru. Sesuaikan label jumlah tetap bila struktur 6×3×5 berubah. Backup versi berbeda ditolak saat impor.

## Revisi tampilan v0.1.1
Nama LCA, tema biru, menu Lean Assessment. Instrumen, aturan skor dan format backup tidak berubah. Kunci localStorage lama dipertahankan agar kompatibel pada origin yang sama. GitHub Free mendukung Pages pada repository publik; private memerlukan paket yang mendukung. Jangan membuat instrumen publik tanpa persetujuan.
