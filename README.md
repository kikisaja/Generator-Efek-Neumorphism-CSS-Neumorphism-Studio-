# 🎨 CSS Neumorphism Studio (Generator Efek Neumorphism)

Aplikasi studio desain CSS (*CSS Neumorphism Studio*) berbasis JavaScript murni untuk merancang efek antarmuka lembut (*Soft UI / Neumorphism*) dengan pengaturan warna dasar, jarak bayangan (*offset*), keburaman (*blur*), dan kontras cahaya secara langsung (*real-time*).

---

## 🎯 Konsep Pembelajaran RPL / Pemrograman Web

1. **Hexadecimal Color Luminance Manipulation:**
   Mengonversi nilai warna heksadesimal (`#RRGGBB`) menjadi saluran integer merah, hijau, dan biru menggunakan `parseInt(..., 16)` untuk menghitung varian warna lebih terang (*highlight*) dan lebih gelap (*shadow*).
2. **Multi-Layer CSS `box-shadow` Composition:**
   Menggabungkan dua arah bayangan berlawanan (positif untuk sisi gelap dan negatif untuk sisi terang) pada satu elemen guna menciptakan ilusi permukaan menonjol.
3. **Real-Time Range Input & Clipboard API:**
   Memantau pergerakan *slider* input secara langsung untuk memperbarui pratinjau visual dan menghasilkan potongan kode CSS siap pakai.

---

## 📂 Struktur Folder Proyek

```text
├── index.html       # Panggung pratinjau Soft UI, kontrol slider/warna, & output kode CSS
├── style.css        # Desain Neobrutalism pink-pop, custom range slider, & bayangan keras
└── script.js        # Algoritma kalkulasi warna terang/gelap, renderer CSS, & Clipboard API