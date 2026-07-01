# Panduan Menjalankan dan Menginstal PWA Offline

Dokumen ini berisi panduan untuk menginstal dan menggunakan aplikasi **Laboratorium Virtual SD** secara offline di berbagai perangkat (Komputer, Laptop, HP Android, dan iPhone/iPad) menggunakan fitur **PWA (Progressive Web App)** yang telah ditambahkan.

---

## 📋 Prasyarat PWA
Service Worker PWA memerlukan koneksi aman (HTTPS) atau dijalankan di `localhost` agar fitur "Instalasi Aplikasi" dapat aktif di browser. 

Oleh karena itu, cara termudah bagi siswa untuk mengunduh aplikasi ini ke perangkat masing-masing adalah dengan **mengunggahnya ke layanan web hosting gratis** (seperti GitHub Pages atau Vercel). Setelah menginstalnya sekali dari link web tersebut, siswa bisa mematikan internet mereka dan aplikasi tetap berjalan 100% secara offline.

---

## 🌐 Cara 1: Mengunggah ke GitHub Pages (Gratis & Paling Praktis)
Jika Anda memiliki akun GitHub, Anda bisa membagikan aplikasi ini dengan mudah:
1. Buat repositori baru di GitHub (misalnya: `lab-virtual-sd`).
2. Unggah seluruh file proyek ini ke repositori tersebut.
3. Masuk ke **Settings** > **Pages** di repositori Anda.
4. Di bawah bagian **Build and deployment**, pilih branch `main` (atau `master`) dan folder `/ (root)`, lalu klik **Save**.
5. Tunggu sekitar 1-2 menit. GitHub akan memberikan tautan web seperti `https://username.github.io/lab-virtual-sd/`.
6. Bagikan tautan tersebut kepada siswa Anda.

---

## 📲 Cara Menginstal di Perangkat Masing-Masing (Offline Mandiri)

Setelah tautan di atas (atau alamat server lokal) dibuka di perangkat, ikuti langkah berikut untuk menginstalnya agar bisa berjalan offline:

### 1. Di Handphone Android (Google Chrome)
1. Buka tautan aplikasi di browser **Google Chrome**.
2. Klik tombol menu titik tiga (⋮) di pojok kanan atas.
3. Pilih **"Instal Aplikasi"** (atau **"Tambahkan ke Layar Utama"**).
4. Klik **Instal**.
5. Ikon **LabVir SD** akan muncul di layar utama HP Anda.
6. **Sekarang Anda bisa mematikan koneksi internet**, lalu ketuk ikon aplikasi tersebut untuk mulai bermain secara offline!

### 2. Di iPhone / iPad (Safari)
1. Buka tautan aplikasi di browser bawaan **Safari** (PWA di iOS hanya didukung via Safari).
2. Ketuk tombol **Bagikan/Share** (ikon kotak dengan panah ke atas) di bagian bawah layar.
3. Geser ke bawah dan pilih **"Tambahkan ke Layar Utama"** (Add to Home Screen).
4. Ketuk **Tambah** (Add) di pojok kanan atas.
5. Ikon **LabVir SD** akan muncul di layar utama iPhone Anda dan dapat dibuka 100% offline.

### 3. Di Laptop / PC (Google Chrome atau Microsoft Edge)
1. Buka tautan aplikasi di browser Chrome atau Edge.
2. Di ujung kanan address bar (kolom tempat mengetik alamat web), Anda akan melihat ikon komputer kecil dengan tanda panah ke bawah (ikon **Instal**).
3. Klik ikon tersebut dan pilih **Instal**.
4. Aplikasi akan terbuka di jendela tersendiri tanpa address bar browser, dan ikon pintasan akan otomatis muncul di desktop/Start Menu komputer Anda.
5. Aplikasi kini siap digunakan offline kapan saja tanpa koneksi internet.

---

## 💻 Cara Menguji PWA di Laptop Sendiri (Lokal)
Jika Anda ingin mengujinya di laptop sendiri sebelum diunggah ke internet:
1. Buka Command Prompt / PowerShell di folder proyek ini.
2. Karena Python sudah terinstal di komputer Anda, jalankan perintah berikut untuk mengaktifkan server lokal:
   ```bash
   python -m http.server 8000
   ```
3. Buka browser (Chrome atau Edge) lalu akses alamat:
   ```
   http://localhost:8000/
   ```
4. Anda akan melihat tombol **Instal** di pojok kanan address bar untuk menginstal aplikasi PWA ini secara lokal!
5. Setelah diinstal, Anda dapat mensimulasikan mode offline dengan membuka Inspect (F12) > tab **Application** > pilih **Service Workers** > centang **Offline**, lalu muat ulang halaman. Aplikasi akan tetap berjalan normal dari memori cache.
