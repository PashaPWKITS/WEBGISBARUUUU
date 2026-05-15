# 🚀 Quick Start Guide - WebGIS Jangkauan Halte Kediri

## Mulai Dalam 30 Detik

### 1. **Buka Aplikasi**
   - Klik/buka file `index.html` di browser Anda
   - Tunggu peta Kediri dimuat
   - Klik "Mulai" pada welcome popup

### 2. **Eksplorasi Peta**
   - 🔍 **Zoom**: Scroll mouse atau gunakan tombol +/-
   - 🖱️ **Pan**: Klik dan drag peta
   - 📍 **My Location**: Klik tombol GPS untuk lokasi Anda

### 3. **Kontrol Layer**
   Klik "Tampilkan Info" di kiri untuk:
   - ✅ Centang/uncek layer yang ingin dilihat
   - 📊 Lihat statistik peta
   - 📖 Baca informasi layer

### 4. **Cari Lokasi**
   - Ketik: `lat,lng` (contoh: `-7.3125,111.9140`)
   - Tekan Enter atau klik 🔍
   - Peta akan zoom ke lokasi

### 5. **Download Data**
   - Klik tombol ⬇️ di kanan atas
   - File GeoJSON akan terunduh
   - Gunakan di QGIS atau aplikasi GIS lain

## 🎯 Skenario Penggunaan

### Analisis Akses Halte Bus
```
1. Buka aplikasi
2. Aktifkan layer: "Area Komersial" + "Jangkauan 400m"
3. Matikan layer lain untuk fokus
4. Klik area untuk lihat detail
5. Export data dengan ⬇️
```

### Perbandingan Jangkauan
```
1. Aktifkan "Jangkauan 400m" (biru)
2. Toggle "Jangkauan 800m" (merah) untuk bandingkan
3. Lihat perbedaan cakupan layanan
4. Analisis area yang kurang terlayani
```

### Identifikasi Area Strategis
```
1. Aktifkan semua layer area (komersial, publik, perumahan)
2. Aktifkan jangkauan halte
3. Identifikasi area yang terjangkau
4. Perhatikan statistik: berapa halte terjangkau?
5. Download untuk presentasi
```

## ⌨️ Keyboard Shortcuts

| Tombol | Fungsi |
|--------|--------|
| `Ctrl+S` | Fokus ke search |
| `Escape` | Tutup popup |
| `+` | Zoom masuk |
| `-` | Zoom keluar |

## 🛠️ Tombol Kontrol

| Tombol | Nama | Fungsi |
|--------|------|--------|
| `+` | Zoom In | Memperbesar peta |
| `−` | Zoom Out | Memperkecil peta |
| `📍` | My Location | Tampilkan lokasi GPS |
| `🔍` | Search | Cari koordinat |
| `⬇️` | Export | Download GeoJSON |

## 📊 Informasi Penting

**Koordinat Kediri**: `-7.3125, 111.9140`

**Layer Utama**:
- 🔵 Jangkauan 400m - Coverage halte radius 400 meter
- 🔴 Jangkauan 800m - Coverage halte radius 800 meter
- 🟫 Area Komersial - Zona komersial
- 🟫 Area Publik - Fasilitas publik
- 🟦 Area Perumahan - Perumahan penduduk

## ❓ Pertanyaan Umum

### Q: Data tidak muncul?
**A**: 
- Refresh halaman (F5)
- Centang checkbox di panel informasi
- Zoom ke area Kediri

### Q: Bagaimana format pencarian?
**A**: Gunakan format `latitude,longitude`
- Contoh: `-7.3125,111.9140`
- Ketik di search box, tekan Enter

### Q: Bisa di-share ke orang lain?
**A**: Belum ada fitur share URL, tapi bisa:
- Export data GeoJSON
- Screenshot peta
- Kirim file HTML

### Q: Bisa diakses di mobile?
**A**: Ya! Aplikasi responsive untuk:
- 📱 Smartphone
- 📱 Tablet
- 💻 Desktop

## 📚 Dokumen Lengkap

- **README.md** - Dokumentasi lengkap untuk user
- **DEVELOPER.md** - Panduan untuk developer yang ingin modify
- **CHANGELOG.md** - Riwayat perubahan dan improvement

## 🎓 Tips Pro

✨ **Tip 1**: Gunakan "Tampilkan Info" untuk layer organization
```
Lebih mudah dinavigasi dari sidebar dibanding legend
```

✨ **Tip 2**: Toggle layer untuk fokus pada analisis
```
Nonaktifkan layer yang tidak diperlukan untuk performa lebih baik
```

✨ **Tip 3**: Gunakan zoom untuk detail
```
Zoom in untuk melihat detail halte dan coverage area
```

✨ **Tip 4**: Export untuk analisis lanjutan
```
Download GeoJSON, buka di QGIS untuk analisis spatial lebih mendalam
```

✨ **Tip 5**: Bookmark lokasi penting
```
Gunakan browser bookmark untuk save lokasi favorit
```

## 🐛 Troubleshooting

| Masalah | Solusi |
|---------|--------|
| Peta blank/hitam | Refresh F5, cek internet connection |
| Layer tidak muncul | Centang di panel, zoom ke Kediri |
| Search tidak bekerja | Pastikan format: `lat,lng` |
| Lambat di mobile | Nonaktifkan beberapa layer |
| Export error | Cek browser support, try different format |

## 📞 Butuh Bantuan?

1. Cek **README.md** untuk dokumentasi detail
2. Baca **DEVELOPER.md** untuk customization
3. Lihat browser console (F12) untuk error messages
4. Periksa CHANGELOG.md untuk fitur terbaru

## 🎉 Selamat!

Anda sekarang siap menggunakan WebGIS Jangkauan Halte Kediri! 🗺️

Selamat mengeksplorasi dan menganalisis data transportasi Kediri! 

---

**Dokumentasi dibuat**: May 2026
**Versi**: 2.0
**Status**: ✅ Ready to Use
