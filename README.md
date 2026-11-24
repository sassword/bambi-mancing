# Bambi: Mancing di Saguling

Game mancing pixel-art di browser (HTML5 Canvas, tanpa library).

## Cara main
Jalankan server lokal dari folder `game` (browser memblokir gambar kalau dibuka langsung sebagai file):

```bash
python3 -m http.server 8765 --directory game
```

Lalu buka http://localhost:8765

## Peta
| Lokasi | Gambar | Isi |
|---|---|---|
| **Lokasi 2 — Dermaga** | `bg/dermaga.png` | Titik awal tiap hari. Naik perahu (Lokasi 1), atau jalan terus ke kanan langsung ke Lokasi 3. |
| **Lokasi 1 — Di Atas Perahu** | `bg/perahu_noboat.png` + `bg/boat.png` + `bg/dalam.png` | Perahu bisa dijalankan kiri/kanan (A/D). Mancing: kamera ikut umpan ke bawah air, makin dalam makin langka. |
| **Lokasi 3 — Halte, Pasar & Warung** | `bg/hub_siang.png` / `bg/hub_malam.png` | Lapak Ikan Segar (jual mentah), **Toko Bumbu & Resep** (lapak kanan: beli bahan khas Indonesia & resep), pintu Warung, Halte (lokasi berikutnya — segera hadir). Jalan ke kiri = kembali ke dermaga. |
| **Lokasi 4 — Situ Datar Buana** | `bg/situ_siang|sore|malam.png` | Naik bus dari halte pasar (Rp 5.000, 45 menit, terakhir 17:00). Jalan setapak tepi situ, titik naik perahu, halte pulang (terakhir 22:00). Ikan khas: nila, mas, nilem, tawes, betok, gabus, patin. |
| **Dalam Warung** | `assets/warung/*` (dari Warung_Sambelan_Sunda_Game_Assets) | Restoran prasmanan: koki memasak ikan hasil tangkapan di kompor lalu menaruhnya ke 5 panci (= menu yang dijual). Buka jam 17:00, Bambi menyendok & mengantar ke 4 meja lesehan; pelanggan puas jalan ke kasir untuk bayar, lalu keluar. Sprite staf/pelanggan/dapur dari `assets/warung2` (Riku_Warung_Sambelan_Sunda_Complete_Asset_Pack). |

## Alur satu hari
1. **06:00–17:00** mancing di waduk.
2. Beli bahan (23 bahan: bumbu & rempah, sayur & buah, daun pisang, santan — ikon di `assets/bahan/`) & resep di **Toko Bumbu & Resep**. Awal game hanya punya resep Ikan Bakar.
   Resep: Ikan Bakar, Ikan Goreng, Pepes, Pindang, Ikan Asin, Ikan Asap, Sambal Dadak, Lalapan, Tumis Kangkung, Sayur Asem, Sayur Lodeh.
   Masuk warung, dekati **panci prasmanan** (E): tiap porsi = ikan + bahan resep (Sayur Asem tanpa ikan). Maks 5 menu di panci.
3. **17:00+** tekan **Buka Warung**. Pelanggan duduk & pesan menu yang pancinya berisi → sendok dari **panci** (maks 2 di tangan) → antar ke meja (**E**). Minuman diambil di toples meja kasir.
4. Pelanggan puas bayar di kasir + tip. Pelanggan yang menunggu terlalu lama pergi kecewa.
5. Tidur, lalu hari berikutnya dimulai. Uang dipakai untuk upgrade Joran, Senar, Cooler, Umpan, dan Dekor Warung.

## Kontrol
- WASD / panah: jalan (Shift = lari) · E: interaksi · F: buku ikan · Esc: tutup menu
- Mancing: tahan & lepas **SPASI** untuk melempar. Saat umpan di air: A/D geser, S turun cepat, W gulung naik.
- Ikan menyambar (**!**): tekan **SPASI** untuk menyentak.
- Saat melawan ikan: tahan **SPASI** untuk menggulung, lepaskan saat tegangan merah atau ikan meronta.

Progres tersimpan otomatis di localStorage browser.

## Aset
- `assets/bambi/`: sprite karakter (dari paket "Riku", nama karakter diganti jadi Bambi), dipotong ulang jadi frame yang seragam.
- `assets/fish/`: 10 ikan Waduk Saguling, latar sudah dihapus.
- `assets/fx/`: cipratan & riak air.

## Aset tambahan (Aset dari ChatGPT)
- `assets/bg/dermaga_sore|malam.png`, `assets/bg/perahu_sore|malam.png` — transisi waktu 16:00→17:00 (sore) dan 18:00→19:00 (malam).
- `assets/warung2/panci_kosong|panci_isi.png` — panci prasmanan; `assets/warung/f_asap.png` — ikon Ikan Asap.
- `assets/warung2/d_esjeruk|d_kopi|d_bandrek|d_cendol.png` — minuman baru (total 6 minuman).
- `assets/warung_hd/walk_blue.png` — pelanggan dengan animasi jalan 4 arah.
- `assets/extra/up_*.png` — ikon upgrade; `assets/extra/bus.png` — gambar bus di menu halte.
