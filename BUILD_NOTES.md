# BUILD_NOTES — DUA CETAKAN (rerun)

- Konsep: spot-the-difference prosedural di Studio Foto Salim, Yogyakarta.
  Dua cetakan canvas 560x470 dari satu keadaan adegan; cetakan kedua
  adalah klon yang diubah tepat satu mutasi ber-seed per elemen terpilih
  (26 elemen, kelas loud/subtle, jarak antarperbedaan >= 74).
- Peningkatan edisi rerun: Pesanan 6 "Cetakan Kilat Pasar Malam"
  (11 perbedaan, 70 detik, peluang mutasi halus 0,85, adegan senja
  pasar malam dengan lampu menyala).
- Deterministik: mulberry32, satu aliran per pesanan
  (seed*100003 + indeks*7919 + 17), seed bawaan 12, `?seed=` mengganti.
- Skor: temuan +100, kombo +25 per temuan beruntun di atas pertama,
  salah klik -50 dan -5 detik, petunjuk -150 (maks 3/pesanan),
  bonus akhir +2 per detik sisa.
- Tanpa jaringan, tanpa aset eksternal; suara WebAudio sintesis.
- Screenshot dossier dipanggung lewat `?shot=play|title|hint|complete`
  dengan temuan sungguhan lewat jalur logika klik yang sama.
- `main.ts` ditulis sesi ini: preflight modul dan shots.json dua arah,
  stage game/ + screenshots/, dossier via vendor buildDossier dengan
  cap teks 163840 B, screenshot maks 4 x 262144 B, game 993 berkas /
  48 MiB / path 1000.
