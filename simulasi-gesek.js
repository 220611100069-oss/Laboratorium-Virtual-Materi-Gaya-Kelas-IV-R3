/**
 * Simulasi Gaya Gesek - FIXED (Gambar Utuh, Tidak Dipotong Sama Sekali)
 * Laboratorium Virtual SD
 */

const simulasiGesek = {
    // State
    permukaan: null,
    kendaraan: null,
    isRunning: false,
    posisi: 50,
    kecepatan: 0,
    animationFrame: null,
    startTime: 0,
    elapsedMs: 0,
    timerInterval: null,
    catatanWaktu: {
        tanah: null,
        aspal: null
    },

    // Config fisika
    config: {
        tanah: { gesek: 0.8, startKecepatan: 3.8, accel: -0.02, minKecepatan: 1.1 },
        aspal: { gesek: 0.3, startKecepatan: 1.5, accel: 0.1, maxKecepatan: 12.0 }
    },

    // Init
    init: function () {
        this.mobil = document.getElementById('mobil');
        this.surfaceImg = document.getElementById('surfaceImg');
        this.simulationArea = document.getElementById('simulationArea');
        this.resultText = document.getElementById('resultText');
        this.surfacePlaceholder = document.getElementById('surfacePlaceholder');
        this.garisJarak = document.getElementById('garisJarak');
        this.garisLabel = document.getElementById('garisLabel');
        this.finishLine = document.getElementById('finishLine');
        this.surfaceBg = document.getElementById('surfaceBackground');

        const self = this;
        this.mobil.addEventListener('click', function () {
            if (!self.isRunning) self.jalankanMobil();
        });

        window.addEventListener('resize', function () {
            if (!self.isRunning && self.permukaan && self.kendaraan) {
                self.updatePositionOnSlope();
            }
        });

        this.setupDragAndDrop();
        this.reset();
    },

    // Drag & Drop
    setupDragAndDrop: function () {
        const self = this;
        const draggables = document.querySelectorAll('.draggable-item');
        let draggedItem = null;
        let clone = null;

        function onPointerMove(e) {
            if (clone) {
                clone.style.left = e.clientX + 'px';
                clone.style.top = e.clientY + 'px';
            }
        }

        function onPointerUp(e) {
            document.removeEventListener('pointermove', onPointerMove);
            document.removeEventListener('pointerup', onPointerUp);

            if (clone && draggedItem) {
                const rect = self.simulationArea.getBoundingClientRect();
                if (e.clientX >= rect.left && e.clientX <= rect.right &&
                    e.clientY >= rect.top && e.clientY <= rect.bottom) {
                    const type = draggedItem.dataset.type;
                    const value = draggedItem.dataset.value;
                    if (type === 'surface') self.pilihPermukaan(value);
                    else if (type === 'vehicle') self.pilihKendaraan(value);
                }
                clone.remove();
                clone = null;
                draggedItem = null;
            }
        }

        draggables.forEach(function (draggable) {
            draggable.addEventListener('pointerdown', function (e) {
                e.preventDefault();
                draggedItem = draggable;
                clone = document.createElement('div');
                clone.className = 'drag-clone';
                const img = draggable.querySelector('img').cloneNode();
                clone.appendChild(img);
                clone.style.left = e.clientX + 'px';
                clone.style.top = e.clientY + 'px';
                document.body.appendChild(clone);
                document.addEventListener('pointermove', onPointerMove);
                document.addEventListener('pointerup', onPointerUp);
            });
        });
    },

    // Posisi kardus mengikuti kemiringan gambar - GAMBAR UTUH
    updatePositionOnSlope: function () {
        if (!this.permukaan || !this.kendaraan) return;

        const area = this.simulationArea;
        const W = area.clientWidth || 700;

        // Tinggi awal (kiri) dan akhir (kanan) dari jalur pada gambar
        const startY = 130;
        const endY = 15;

        // Batas awal (X) disesuaikan dengan gambar (tanah3.png mulai agak di tengah)
        const startX = (this.permukaan === 'tanah') ? 220 : 120;

        // Posisi kardus (dari kiri)
        // Pastikan this.posisi minimal sama dengan startX
        const posX = Math.max(startX, Math.min(W - 100, Math.max(this.posisi, startX)));

        // Menghitung posisi Y berdasarkan kemiringan gambar
        const progress = posX / W;
        const surfaceY = startY - (progress * (startY - endY));

        // Sudut kemiringan (positif agar menunduk ke bawah/searah jarum jam)
        const angleRad = Math.atan((startY - endY) / W);
        const angleDeg = angleRad * 180 / Math.PI;

        // Posisi kardus menempel pada permukaan (dinaikkan sedikit agar di tengah jalan)
        const bottomPos = surfaceY + 15;

        this.mobil.style.left = posX + 'px';
        this.mobil.style.bottom = bottomPos + 'px';
        this.mobil.style.transform = 'rotate(' + angleDeg + 'deg)';
        this.mobil.style.width = '100px';
        this.mobil.style.display = 'block';

        // Update garis jejak
        if (this.garisJarak) {
            const startProgress = startX / W;
            const startSurfaceY = startY - (startProgress * (startY - endY));
            const distance = Math.max(0, posX - startX);
            const slopeLen = distance / Math.cos(Math.abs(angleRad));

            this.garisJarak.style.width = slopeLen + 'px';
            this.garisJarak.style.transformOrigin = 'left center';
            this.garisJarak.style.transform = 'rotate(' + angleDeg + 'deg)';
            this.garisJarak.style.bottom = (startSurfaceY + 5) + 'px';
            this.garisJarak.style.left = startX + 'px';
            this.garisJarak.style.opacity = '1';
        }

        // Update finish line
        if (this.finishLine) {
            const finishX = W - 250;
            const finishProgress = finishX / W;
            const finishSurfaceY = startY - (finishProgress * (startY - endY));
            this.finishLine.style.bottom = (finishSurfaceY + 10) + 'px';
            this.finishLine.style.right = 'auto';
            this.finishLine.style.left = (finishX - 30) + 'px';
            this.finishLine.style.display = 'block';
        }

        // Update label jarak
        if (this.garisLabel && this.isRunning) {
            const dist = (posX - 120) / Math.cos(Math.abs(angleRad));
            const ms = performance.now() - this.startTime;
            const sec = ms / 1000;
            const speed = sec > 0 ? (dist / sec).toFixed(1) : 0;

            this.garisLabel.innerHTML = '⚡ Kecepatan: ' + speed + ' m/detik';
            this.garisLabel.style.display = 'block';

            // Posisikan label melayang tepat di atas kardus
            this.garisLabel.style.left = (posX + 50) + 'px'; // 50px adalah setengah lebar kardus agar di tengah
            this.garisLabel.style.bottom = (bottomPos + 80) + 'px';
            this.garisLabel.style.top = 'auto';
        }
    },

    // Pilih Permukaan - GAMBAR UTUH, TIDAK DIPOTONG
    pilihPermukaan: function (type) {
        if (this.isRunning) return;
        this.permukaan = type;

        if (this.surfacePlaceholder) this.surfacePlaceholder.style.display = 'none';

        // TAMPILKAN GAMBAR UTUH - TANPA CLIP-PATH, TANPA POTONGAN
        this.surfaceBg.style.cssText = 'opacity: 1;';
        this.surfaceBg.style.height = '260px';
        this.surfaceBg.style.bottom = '0px';
        this.surfaceBg.style.overflow = 'visible';
        this.surfaceBg.style.background = 'transparent';

        document.getElementById('indicatorTanah').style.display = 'none';
        document.getElementById('indicatorAspal').style.display = 'none';
        document.getElementById('optionTanah').classList.remove('selected');
        document.getElementById('optionAspal').classList.remove('selected');

        const key = type.charAt(0).toUpperCase() + type.slice(1);
        document.getElementById('indicator' + key).style.display = 'block';
        document.getElementById('option' + key).classList.add('selected');

        // Gambar ditampilkan UTUH
        this.surfaceImg.src = 'asset/' + type + '3.png';
        this.surfaceImg.style.objectFit = 'fill';
        this.surfaceImg.style.width = '100%';
        this.surfaceImg.style.height = '100%';
        this.surfaceImg.style.display = 'block';
        this.surfaceImg.style.position = 'relative';

        this.simulationArea.setAttribute('data-surface', type);
        this.simulationArea.classList.add('has-surface');

        if (!this.isRunning) {
            this.posisi = (type === 'tanah') ? 220 : 120;
        }

        if (this.kendaraan) {
            setTimeout(() => this.updatePositionOnSlope(), 100);
        }

        const vehicleText = this.kendaraan
            ? '✅ Klik kardus di area simulasi untuk menjalankannya!'
            : '📦 Sekarang seret kardus ke area simulasi!';
        this.resultText.innerHTML = this.createResultUI(
            '🌍 Permukaan Dipilih',
            type === 'tanah' ? '🌾 Tanah' : '🛣️ Aspal',
            vehicleText
        );
    },

    // Pilih Benda (Kardus)
    pilihKendaraan: function (type) {
        if (this.isRunning) return;
        this.kendaraan = type;

        this.mobil.style.display = 'block';
        document.getElementById('indicatorKardus').style.display = 'block';
        document.getElementById('optionKardus').classList.add('selected');

        const imgEl = this.mobil.querySelector('img');
        imgEl.src = 'asset/' + type + '.png';
        imgEl.alt = type.charAt(0).toUpperCase() + type.slice(1);
        imgEl.style.width = '100%';
        imgEl.style.height = 'auto';

        this.simulationArea.classList.add('has-vehicle');

        if (this.permukaan) {
            setTimeout(() => this.updatePositionOnSlope(), 100);
        }

        if (this.permukaan) {
            this.resultText.innerHTML = this.createResultUI(
                '📦 Kardus Siap',
                'Kardus di permukaan ' + (this.permukaan === 'tanah' ? '🌾 Tanah' : '🛣️ Aspal'),
                '👆 Klik kardus tersebut untuk melihatnya bergerak!'
            );
        } else {
            this.resultText.innerHTML = this.createResultUI(
                '📦 Kardus Dipilih',
                'Kardus',
                '⚠️ Jangan lupa seret permukaan ke area simulasi, lalu klik kardus untuk mulai!'
            );
        }
    },

    // Jalankan Simulasi
    jalankanMobil: function () {
        if (!this.permukaan || !this.kendaraan || this.isRunning) {
            if (!this.permukaan) {
                this.resultText.innerHTML = this.createResultUI(
                    '⚠️ Peringatan', 'Permukaan Belum Dipilih',
                    'Silakan seret permukaan (Tanah/Aspal) terlebih dahulu!'
                );
            }
            return;
        }

        this.isRunning = true;
        this.simulationArea.classList.add('is-running');
        this.simulationArea.classList.remove('has-run');

        this.kecepatan = this.config[this.permukaan].startKecepatan;
        this.startTime = performance.now();
        this.elapsedMs = 0;
        this.mulaiStopwatch();
        this.animate();
    },

    // Loop Animasi
    animate: function () {
        const self = this;
        const W = this.simulationArea.clientWidth || 700;
        const finishX = W - 250;

        function step() {
            if (self.posisi >= finishX) {
                self.posisi = finishX;
                self.updatePositionOnSlope();

                self.isRunning = false;
                self.simulationArea.classList.remove('is-running');
                self.simulationArea.classList.add('has-run');
                self.elapsedMs = performance.now() - self.startTime;
                self.hentikanStopwatch();
                self.tampilkanHasil();
                return;
            }

            // Fisika
            const cfg = self.config[self.permukaan];
            if (self.permukaan === 'aspal') {
                self.kecepatan = Math.min(cfg.maxKecepatan, self.kecepatan + cfg.accel);
            } else {
                self.kecepatan = Math.max(cfg.minKecepatan, self.kecepatan + cfg.accel);
            }

            self.posisi += self.kecepatan;
            self.updatePositionOnSlope();

            self.animationFrame = requestAnimationFrame(step);
        }

        step();
    },

    // Tampilkan Hasil
    tampilkanHasil: function () {
        const isTanah = this.permukaan === 'tanah';
        const waktuDetik = this.formatDetik(this.elapsedMs);
        this.catatanWaktu[this.permukaan] = waktuDetik;
        const perbandingan = this.getPerbandinganWaktuHTML();

        this.resultText.innerHTML = this.createResultUI(
            isTanah ? '✅ Permukaan Tanah' : '✅ Permukaan Aspal',
            '📦 Kardus | Gaya Gesek: ' + (isTanah ? '🔥 BESAR' : '💨 KECIL') +
            ' | Pergerakan: ' + (isTanah ? '🐢 MELAMBAT' : '🚀 MELUNCUR'),
            '⏱️ Waktu tempuh: <span class="highlight">' + waktuDetik + ' detik</span><br><br>' +
            (isTanah
                ? '🌾 Tanah yang kasar menghasilkan gaya gesek <strong>lebih besar</strong> pada kardus, sehingga kardus bergerak <strong>lebih lambat</strong>.'
                : '🛣️ Aspal yang halus menghasilkan gaya gesek <strong>lebih kecil</strong>, sehingga kardus bergerak <strong>lebih cepat</strong>.') +
            perbandingan
        );
    },

    // Reset
    reset: function () {
        if (this.animationFrame) cancelAnimationFrame(this.animationFrame);

        const startX = (this.permukaan === 'tanah') ? 220 : 120;
        this.posisi = startX;
        this.kecepatan = 0;
        this.isRunning = false;
        this.hentikanStopwatch();
        this.elapsedMs = 0;
        // Kita tidak reset this.permukaan agar yang sudah terpilih tetap ada
        this.kendaraan = null;

        // Reset kardus
        this.mobil.style.transition = 'none';
        this.mobil.style.left = startX + 'px';
        this.mobil.style.bottom = '';
        this.mobil.style.transform = 'rotate(0deg)';
        this.mobil.style.display = 'none';
        this.mobil.style.width = '100px';

        // Reset surface - GAMBAR UTUH
        this.surfaceBg.style.cssText = 'opacity: 0;';
        this.surfaceBg.style.height = '260px';
        this.surfaceBg.style.bottom = '0px';
        this.surfaceBg.style.overflow = 'visible';

        // Reset indikator
        document.getElementById('indicatorTanah').style.display = 'none';
        document.getElementById('indicatorAspal').style.display = 'none';
        document.getElementById('optionTanah').classList.remove('selected');
        document.getElementById('optionAspal').classList.remove('selected');

        const indicatorKardus = document.getElementById('indicatorKardus');
        if (indicatorKardus) indicatorKardus.style.display = 'none';
        const optionKardus = document.getElementById('optionKardus');
        if (optionKardus) optionKardus.classList.remove('selected');

        // Reset garis
        if (this.garisJarak) {
            this.garisJarak.style.width = '0px';
            this.garisJarak.style.transform = '';
            this.garisJarak.style.opacity = '0';
        }
        if (this.garisLabel) {
            this.garisLabel.style.display = 'none';
        }
        if (this.finishLine) {
            this.finishLine.style.display = 'none';
        }

        if (this.surfacePlaceholder) this.surfacePlaceholder.style.display = 'flex';

        this.simulationArea.classList.remove('has-surface', 'has-vehicle', 'motor-active', 'is-running', 'has-run');
        this.simulationArea.removeAttribute('data-surface');

        this.resultText.innerHTML = '🔄 Seret permukaan (Tanah/Aspal) dan benda (Kardus) ke area simulasi, lalu klik kardus untuk menjalankannya!';
    },

    // Helper
    createResultUI: function (title, highlight, content) {
        return '<div class="result-item">' +
            '<strong>' + title + ':</strong><br>' +
            '<span class="highlight">' + highlight + '</span><br>' +
            content + '</div>';
    },

    mulaiStopwatch: function () {
        const self = this;
        this.hentikanStopwatch();
        this.timerInterval = setInterval(function () {
            if (!self.isRunning) return;
            self.elapsedMs = performance.now() - self.startTime;
            self.resultText.innerHTML = self.createResultUI(
                '⏱️ Stopwatch Berjalan',
                '📦 Kardus di ' + (self.permukaan === 'tanah' ? '🌾 Tanah' : '🛣️ Aspal'),
                'Waktu saat ini: <span class="highlight">' + self.formatDetik(self.elapsedMs) + ' detik</span><br>' +
                '🏃 Kardus sedang meluncur menuju garis finish... 🏁'
            );
        }, 100);
    },

    hentikanStopwatch: function () {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
    },

    formatDetik: function (ms) {
        return (ms / 1000).toFixed(2);
    },

    getPerbandinganWaktuHTML: function () {
        if (!this.catatanWaktu.tanah && !this.catatanWaktu.aspal) return '';
        const wT = this.catatanWaktu.tanah ? this.catatanWaktu.tanah + ' detik' : '-';
        const wA = this.catatanWaktu.aspal ? this.catatanWaktu.aspal + ' detik' : '-';
        return '<br><br>📊 <strong>Catatan Stopwatch:</strong><br>' +
            '🌾 Tanah: <span class="highlight">' + wT + '</span><br>' +
            '🛣️ Aspal: <span class="highlight">' + wA + '</span>';
    }
};

window.addEventListener('DOMContentLoaded', function () {
    simulasiGesek.init();
});