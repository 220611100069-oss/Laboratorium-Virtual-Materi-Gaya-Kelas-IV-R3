if ('serviceWorker' in navigator) {
  // Bypass Service Worker di localhost/127.0.0.1 agar Live Server VS Code berfungsi normal
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    navigator.serviceWorker.getRegistrations().then(function(registrations) {
      for(let registration of registrations) {
        registration.unregister();
      }
    });
    console.log('[PWA] Service Worker dinonaktifkan di local development.');
  } else {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js')
        .then(registration => {
          console.log('[PWA] Service Worker terdaftar dengan scope:', registration.scope);
        })
        .catch(error => {
          console.error('[PWA] Pendaftaran Service Worker gagal:', error);
        });
    });
  }
}
