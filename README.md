# WebGIS Jangkauan Halte Kediri - Panduan Lengkap

## 🎯 Tentang Aplikasi

WebGIS Jangkauan Halte Kediri adalah aplikasi pemetaan interaktif berbasis web yang menganalisis jangkauan transportasi umum bus di Kota Kediri dengan radius coverage 400m dan 800m dari setiap halte.

## ✨ Fitur Utama

### 1. **Navigasi Peta**
- **Zoom In/Out**: Gunakan tombol +/- atau scroll mouse untuk memperbesar/memperkecil peta
- **Pan**: Klik dan drag untuk menggeser peta
- **My Location**: Klik tombol 📍 untuk menampilkan lokasi GPS Anda (memerlukan izin browser)

### 2. **Pencarian Koordinat**
- Cari lokasi berdasarkan koordinat latitude dan longitude
- Format: `lat,lng` (contoh: `-7.3125,111.9140`)
- Tekan Enter atau klik tombol 🔍 untuk mencari
- Shortcut keyboard: `Ctrl+S` untuk fokus ke search box

### 3. **Kontrol Layer**
Panel informasi menampilkan semua layer yang dapat dikontrol:
- **Administrasi & Lahan**: Batas administrasi dan penggunaan lahan
- **Area Penggunaan**: Area komersial, publik, dan perumahan
- **Jangkauan & Transportasi**: Coverage area, jaringan, dan halte

Centang/uncek layer untuk menampilkan atau menyembunyikan data.

### 4. **Statistik Real-time**
Lihat informasi:
- **Total Halte BUS**: Jumlah halte dalam dataset
- **Area Jangkauan**: Rasio layer aktif terhadap total layer
- **Layer Aktif**: Jumlah layer yang sedang ditampilkan

### 5. **Legenda Interaktif**
Tampilkan simbol dan warna untuk setiap layer:
- 🔵 Jangkauan 400m (biru)
- 🔴 Jangkauan 800m (merah)
- 🟫 Area Komersial (coklat terang)
- 🟫 Area Publik (coklat gelap)
- 🟦 Area Perumahan (biru gelap)
- 🛣️ Jaringan Transportasi (hitam)
- 🖇️ Halte BUS (marker SVG)

### 6. **Export Data**
- **GeoJSON Export**: Tombol ⬇️ untuk download semua layer sebagai file GeoJSON
- Gunakan untuk analisis lanjutan di tools GIS lain

### 7. **Informasi Detail**
Klik pada fitur di peta untuk melihat:
- Nama lokasi
- Atribut geografis
- Area measurements
- Data terkait lainnya

## 🎮 Keyboard Shortcuts

| Shortcut | Fungsi |
|----------|--------|
| `Ctrl+S` / `Cmd+S` | Fokus ke search box |
| `Escape` | Tutup welcome popup |
| `+` | Zoom in |
| `-` | Zoom out |

## 📊 Data Layer

### Layer yang Tersedia:

1. **Batas Administrasi** - Batas wilayah kota Kediri
2. **Penggunaan Lahan** - Klasifikasi penggunaan lahan
3. **Area Komersial** - Zona komersial dengan akses halte
4. **Area Publik** - Fasilitas publik yang terjangkau halte
5. **Area Perumahan** - Area perumahan dalam jangkauan halte
6. **Jaringan Transportasi** - Rute jalan dan transportasi utama
7. **Area Jangkauan 400m** - Coverage area halte radius 400 meter
8. **Area Jangkauan 800m** - Coverage area halte radius 800 meter
9. **Halte BUS** - Lokasi titik halte bus di Kediri

## 🛠️ Fitur Teknis

### CSS Enhancements (`css/webgis-enhancements.css`)
- Animasi smooth untuk transisi UI
- Styling popup dan table data yang lebih baik
- Scrollbar custom
- Print-friendly styles
- Mobile optimization

### Helper Functions (`js/webgis-helpers.js`)
Fungsi utility yang tersedia untuk pengembangan lebih lanjut:
- `showNotification()` - Tampilkan notifikasi
- `formatArea()` - Format satuan area otomatis
- `formatDistance()` - Format satuan jarak
- `exportToCSV()` - Export data ke CSV
- `calculateDistance()` - Hitung jarak (Haversine formula)
- `copyToClipboard()` - Salin ke clipboard
- `printMap()` - Cetak peta
- `generateStatistics()` - Hitung statistik data

### Custom API Functions
```javascript
// Export data ke GeoJSON
window.exportGeoJSON()

// Perbarui statistik peta
updateStatistics()

// Download peta sebagai gambar (in development)
window.exportMapAsImage()
```

## 📱 Responsive Design

Aplikasi ini telah dioptimalkan untuk:
- **Desktop**: Tampilan penuh dengan semua kontrol
- **Tablet**: Layout yang disesuaikan, sidebar dapat dikecilkan
- **Mobile**: Tampilan stacked, panel informasi collapsible

## ♿ Accessibility Features

- ARIA labels untuk semua kontrol interaktif
- Keyboard navigation support
- High contrast dark theme
- Focus indicators yang jelas
- Semantic HTML structure

## 🚀 Tips Penggunaan

1. **Analisis Akses Halte**
   - Aktifkan layer area jangkauan (400m dan 800m)
   - Matikan area penggunaan lain untuk fokus
   - Klik area untuk melihat detail cakupan

2. **Analisis Area Komersial**
   - Aktifkan "Area Komersial" dan "Jangkauan 400m"
   - Identifikasi area komersial yang terjangkau halte
   - Export data untuk analisis lebih lanjut

3. **Perbandingan Jangkauan**
   - Toggle antara layer 400m dan 800m
   - Lihat perbedaan coverage area
   - Analisis dampak ekspansi radius

## 📝 Metadata

- **Sistem Proyeksi**: WGS84 (EPSG:4326)
- **Lokasi**: Kota Kediri, Jawa Timur, Indonesia
- **Basis Data**: QGIS Project
- **Base Map**: ESRI Satellite Imagery
- **Framework**: Leaflet.js
- **Author**: Muhammad Rafi Pasha (5015251140)
- **Program**: Perencanaan Wilayah dan Kota - ITS

## ⚠️ Catatan Penting

- Data merupakan analisis berdasarkan radius buffer dari lokasi halte
- Untuk analisis presisi tinggi, gunakan tools GIS profesional
- Data dapat diperbarui sesuai dengan perubahan jaringan halte
- Browser harus mendukung HTML5 dan WebGL untuk performa optimal

## 🔍 Troubleshooting

### Peta tidak muncul
- Refresh halaman (F5 atau Cmd+R)
- Periksa koneksi internet
- Clearkan cache browser

### Layer tidak muncul
- Pastikan checkbox layer sudah dicentang di panel informasi
- Cek bahwa Anda telah zoom ke area yang sesuai
- Buka browser console untuk melihat error messages

### Pencarian tidak bekerja
- Pastikan format koordinat benar: `lat,lng`
- Koordinat harus dalam range: lat [-90, 90], lng [-180, 180]
- Contoh valid: `-7.3125,111.9140`

## 📞 Support

Untuk pertanyaan atau feedback mengenai aplikasi ini, silakan hubungi:
- **Email**: [contact email if available]
- **Institution**: Institut Teknologi Sepuluh Nopember (ITS)
- **Department**: Perencanaan Wilayah dan Kota

---

**Selamat menggunakan WebGIS Jangkauan Halte Kediri!** 🗺️
