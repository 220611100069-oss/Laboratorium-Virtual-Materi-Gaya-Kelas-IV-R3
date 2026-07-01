# Panduan Mengirim Berkas Offline (ZIP & APK)

Jika Anda ingin langsung mengirimkan aplikasi ini kepada siswa (lewat WhatsApp, Google Drive, atau Flashdisk) agar mereka tinggal pasang dan jalankan secara offline di perangkat masing-masing, berikut adalah caranya:

---

## Opsi 1: Berupa Berkas ZIP (Khusus Laptop / PC)
Ini adalah cara tercepat dan termudah untuk pengguna Laptop/Komputer (Windows/Mac).

### Cara Mengirim (Dari Laptop Anda):
1. Buka folder tempat proyek Anda berada (`c:\Users\iwynv\OneDrive\Documents\`).
2. Klik kanan pada folder **`LabVir1`**.
3. Pilih **"Send to"** > **"Compressed (zipped) folder"** (atau jika menggunakan Windows 11, pilih **"Compress to ZIP file"**).
4. Berkas bernama **`LabVir1.zip`** akan terbentuk.
5. Kirim berkas `LabVir1.zip` ini ke siswa Anda via WhatsApp Web, Google Drive, atau salin ke Flashdisk.

### Cara Menjalankan (Di Laptop Siswa):
1. Siswa mengunduh berkas `LabVir1.zip` tersebut.
2. Klik kanan pada berkas zip tersebut, lalu pilih **"Extract All..."** (Ekstrak Semua).
3. Masuk ke folder hasil ekstrak, lalu klik ganda (*double-click*) berkas **`index.html`** (atau `cover.html`).
4. Aplikasi akan langsung berjalan di browser mereka secara offline penuh tanpa perlu internet atau aplikasi server tambahan.

---

## Opsi 2: Berupa Berkas APK (Khusus HP Android)
Untuk HP Android, kita bisa mengubah folder web ini menjadi berkas aplikasi `.apk` menggunakan layanan pembuat APK instan gratis.

### Cara Membuat Berkas APK Sendiri:
Cara termudah adalah menggunakan layanan online gratis **WebIntoApp**:
1. Buat berkas ZIP dari proyek Anda seperti langkah pada Opsi 1 di atas (`LabVir1.zip`).
2. Buka browser dan kunjungi situs: **[https://www.webintoapp.com](https://www.webintoapp.com)**.
3. Klik tombol **"Get Started"** atau **"Convert Now"**.
4. Pilih opsi **"HTML Files (Local App)"** (karena semua berkas Anda sudah offline di laptop).
5. Unggah berkas `LabVir1.zip` yang sudah Anda buat tadi.
6. Isi formulir informasi aplikasi:
   - **App Name**: `Laboratorium Virtual SD`
   - **Package Name**: `com.labvir.sd`
   - **App Icon**: Unggah berkas ikon PWA Anda yang ada di `asset/icon-512.png`.
7. Klik **"Generate APK"** dan tunggu proses pembuatan selesai (biasanya 1-2 menit).
8. Unduh berkas `.apk` yang dihasilkan ke laptop/HP Anda.

### Cara Mengirim & Menjalankan (Di HP Siswa):
1. Kirim berkas `.apk` tersebut ke siswa Anda (misal lewat WhatsApp atau Google Drive).
2. Siswa mengunduh berkas `.apk` tersebut di HP Android mereka.
3. Siswa mengetuk berkas tersebut untuk menginstalnya.
   *(Catatan: Jika muncul peringatan keamanan karena menginstal dari luar Play Store, pilih "Izinkan dari sumber ini" atau "Tetap Instal").*
4. Setelah terpasang, ikon aplikasi akan muncul di HP siswa dan bisa dimainkan offline selamanya tanpa kuota internet!
