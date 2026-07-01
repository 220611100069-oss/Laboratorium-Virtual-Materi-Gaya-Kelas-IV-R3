/**
 * Simulasi Gaya Magnet
 * Laboratorium Virtual SD
 * Author: Frissenda Septrianur Marinda Karno Putri - 220611100069
 */

const simulasiMagnet = {
    benda: null,
    fixedMagnet: null,
    isRunning: false,
    animationFrame: null,

    config: {
        paku: { attracted: true, isMagnet: false, material: 'BESI', icon: '📌', label: 'Paku' },
        peniti: { attracted: true, isMagnet: false, material: 'BESI', icon: '🧷', label: 'Peniti' },
        jarum: { attracted: true, isMagnet: false, material: 'BAJA', icon: '🪡', label: 'Jarum' },
        penghapus: { attracted: false, isMagnet: false, material: 'KARET', icon: '✏️', label: 'Penghapus' },
        karet: { attracted: false, isMagnet: false, material: 'KARET', icon: '🔴', label: 'Karet' },
        pensil: { attracted: false, isMagnet: false, material: 'KAYU', icon: '✏️', label: 'Pensil' },
        magnet1: { attracted: true, isMagnet: true, material: 'MAGNET', icon: '🧲', label: 'Magnet 1' },
        magnet2: { attracted: true, isMagnet: true, material: 'MAGNET', icon: '🧲', label: 'Magnet 2' }
    },

    init: function() {
        this.simulationArea = document.getElementById('simulationArea');
        this.testObject = document.getElementById('testObject');
        this.objectImg = document.getElementById('objectImg');
        this.objectLabel = document.getElementById('objectLabel');
        this.resultText = document.getElementById('resultText');
        this.attractionLine = document.getElementById('attractionLine');
        this.surfacePlaceholder = document.getElementById('surfacePlaceholder');
        this.magnet = document.getElementById('magnet');
        this.fixedMagnetImg = document.getElementById('fixedMagnetImg');
        this.fixedMagnetLabel = document.getElementById('fixedMagnetLabel');

        const self = this;
        this.testObject.addEventListener('click', function() {
            if (!self.isRunning) {
                self.tarikBenda();
            }
        });

        this.setupDragAndDrop();
        this.reset();
    },

    setupDragAndDrop: function() {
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
                
                // Cek apakah didrop di area simulasi
                if (e.clientX >= rect.left && e.clientX <= rect.right &&
                    e.clientY >= rect.top && e.clientY <= rect.bottom) {
                    
                    const value = draggedItem.dataset.value;
                    self.pilihBenda(value);
                }
                
                clone.remove();
                clone = null;
                draggedItem = null;
            }
        }

        draggables.forEach(function(draggable) {
            draggable.addEventListener('pointerdown', function(e) {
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

    pilihMagnet: function(type) {
        this.fixedMagnet = type;
        this.magnet.style.opacity = '1';
        this.fixedMagnetImg.src = 'asset/' + type + '.png';
        this.fixedMagnetLabel.innerHTML = this.config[type].label;
        
        document.getElementById('indicatorMainMagnet1').style.display = 'none';
        document.getElementById('indicatorMainMagnet2').style.display = 'none';
        document.getElementById('mainMagnet1').classList.remove('selected');
        document.getElementById('mainMagnet2').classList.remove('selected');
        
        document.getElementById('indicatorMain' + type.charAt(0).toUpperCase() + type.slice(1)).style.display = 'block';
        document.getElementById('main' + type.charAt(0).toUpperCase() + type.slice(1)).classList.add('selected');
    },

    pilihBenda: function(type) {
        if (this.isRunning) return;
        
        this.benda = type;
        const config = this.config[type];
        
        ['paku','peniti','jarum','penghapus','karet','pensil','magnet1','magnet2'].forEach(item => {
            document.getElementById('indicator' + item.charAt(0).toUpperCase() + item.slice(1)).style.display = 'none';
            document.getElementById('option' + item.charAt(0).toUpperCase() + item.slice(1)).classList.remove('selected');
        });
        
        document.getElementById('indicator' + type.charAt(0).toUpperCase() + type.slice(1)).style.display = 'block';
        document.getElementById('option' + type.charAt(0).toUpperCase() + type.slice(1)).classList.add('selected');
        this.objectImg.src = 'asset/' + type + '.png';
        this.objectLabel.innerHTML = config.icon + ' ' + config.label;
        
        this.testObject.style.transition = 'all 0.5s ease';
        this.testObject.style.transform = 'translateX(0)';
        this.testObject.style.opacity = '1';
        
        this.resultText.innerHTML = this.createResultUI(
            '✅ Benda Dipilih',
            config.icon + ' ' + config.label + ' (' + config.material + ')',
            config.attracted 
                ? 'Benda akan bergerak mendekat ke magnet.' 
                : 'Benda tidak akan bergerak (tidak tertarik magnet).<br>Klik "Tarik dengan Magnet"!'
        );
    },

    tarikBenda: function() {
        if (!this.benda || this.isRunning) return;
        if (!this.fixedMagnet) {
            this.resultText.innerHTML = '<div class="result-item fail"><strong>⚠️ Peringatan:</strong><br>Silakan pilih Magnet Utama terlebih dahulu sebelum menguji benda!</div>';
            return;
        }
        
        this.isRunning = true;
        this.attractionLine.style.opacity = '1';
        
        const config = this.config[this.benda];
        
        if (config.isMagnet) {
            if (this.fixedMagnet === this.benda) {
                this.animateAttraction();
            } else {
                this.animateVibrate();
            }
        } else if (config.attracted) {
            this.animateAttraction();
        } else {
            this.showNoAttraction();
        }
    },

    animateAttraction: function() {
        const self = this;
        let start = null;
        const duration = 1500;

        function step(timestamp) {
            if (!start) start = timestamp;
            const progress = (timestamp - start) / duration;
            
            if (progress < 1) {
                const easeIn = progress * progress * progress;
                const currentPos = -350 * easeIn;
                
                self.testObject.style.transform = 'translateX(' + currentPos + 'px)';
                self.testObject.style.opacity = 1 - (progress * 0.2);
                
                self.animationFrame = requestAnimationFrame(step);
            } else {
                self.isRunning = false;
                self.attractionLine.style.opacity = '0';
                self.tampilkanHasil(true);
            }
        }
        
        requestAnimationFrame(step);
    },

    animateVibrate: function() {
        const self = this;
        self.testObject.classList.add('vibrating');
        self.magnet.classList.add('vibrating');
        
        setTimeout(function() {
            self.testObject.classList.remove('vibrating');
            self.magnet.classList.remove('vibrating');
            self.isRunning = false;
            self.attractionLine.style.opacity = '0';
            self.tampilkanHasilTolak();
        }, 1500);
    },

    showNoAttraction: function() {
        const self = this;
        
        setTimeout(function() {
            self.isRunning = false;
            self.attractionLine.style.opacity = '0';
            self.tampilkanHasil(false);
        }, 1000);
    },

    tampilkanHasil: function(isAttracted) {
        const config = this.config[this.benda];
        const isMagnetInteraction = config.isMagnet && isAttracted;
        const className = isAttracted ? 'success' : 'fail';
        
        this.resultText.innerHTML = '<div class="result-item ' + className + '">' +
            '<strong>' + (isAttracted ? '✅' : '❌') + ' ' + config.icon + ' ' + config.label + ' ' + (isAttracted ? 'TERTARIK' : 'TIDAK TERTARIK') + '</strong><br><br>' +
            '• Benda: <span class="highlight">' + config.label + '</span><br>' +
            '• Bahan: <span class="highlight">' + config.material + '</span><br>' +
            '• Hasil: <span class="highlight">' + (isAttracted ? 'TER TARIK KE MAGNET UTAMA' : 'TIDAK TER TARIK') + '</span><br>' +
            '• Gerakan: <span class="highlight">' + (isAttracted ? 'MENDEKAT' : 'TIDAK BERGERAK') + '</span><br><br>' +
            (isMagnetInteraction
                ? 'Ketika dua magnet dengan kutub yang berbeda saling didekatkan (Utara dan Selatan), maka kedua magnet akan tarik-menarik.'
                : (isAttracted 
                    ? config.icon + ' terbuat dari ' + config.material.toLowerCase() + ' yang merupakan bahan ferromagnetik. Magnet dapat menarik benda yang terbuat dari besi, baja, atau logam tertentu.' 
                    : config.icon + ' terbuat dari ' + config.material.toLowerCase() + ' yang bukan bahan logam. Magnet tidak dapat menarik benda ini.')
            ) +
            '</div>';
    },

    tampilkanHasilTolak: function() {
        this.resultText.innerHTML = '<div class="result-item fail">' +
            '<strong>❌ Kutub yang SAMA bertemu! Keduanya TOLAK-MENOLAK</strong><br><br>' +
            '• Benda: <span class="highlight">Magnet</span><br>' +
            '• Hasil: <span class="highlight">TIDAK TERTARIK (TOLAK-MENOLAK)</span><br>' +
            '• Gerakan: <span class="highlight">BERGETAR / MENDORONG</span><br><br>' +
            'Ketika kutub Utara (U) bertemu dengan Utara (U), atau Selatan (S) bertemu dengan Selatan (S), magnet akan saling tolak-menolak dan tidak bisa menempel.' +
            '</div>';
    },

    reset: function() {
        if (this.animationFrame) {
            cancelAnimationFrame(this.animationFrame);
        }
        
        this.testObject.style.transition = 'all 0.5s ease';
        this.testObject.style.transform = 'translateX(0)';
        this.testObject.style.display = 'none';
        if (this.surfacePlaceholder) this.surfacePlaceholder.style.display = 'flex';
        
        this.isRunning = false;
        this.benda = null;
        this.fixedMagnet = null;
        this.attractionLine.style.opacity = '0';
        
        document.getElementById('indicatorMainMagnet1').style.display = 'none';
        document.getElementById('indicatorMainMagnet2').style.display = 'none';
        document.getElementById('mainMagnet1').classList.remove('selected');
        document.getElementById('mainMagnet2').classList.remove('selected');
        this.magnet.style.opacity = '0.5';
        this.fixedMagnetImg.src = 'asset/magnet1.png';
        this.fixedMagnetLabel.innerHTML = 'Pilih Magnet Utama';

        ['paku','peniti','jarum','penghapus','karet','pensil','magnet1','magnet2'].forEach(item => {
            const ind = document.getElementById('indicator' + item.charAt(0).toUpperCase() + item.slice(1));
            const opt = document.getElementById('option' + item.charAt(0).toUpperCase() + item.slice(1));
            if(ind) ind.style.display = 'none';
            if(opt) opt.classList.remove('selected');
        });
        
        this.resultText.innerHTML = 'Pilih Magnet Utama terlebih dahulu, lalu seret benda ke area simulasi dan klik untuk menguji!';
    },

    createResultUI: function(title, highlight, content) {
        return '<div class="result-item">' +
            '<strong>' + title + ':</strong><br>' +
            '<span class="highlight">' + highlight + '</span><br>' +
            content +
            '</div>';
    }
};

function kembaliKeSimulasi() {
    window.location.href = 'simulasi.html';
}