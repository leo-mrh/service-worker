// Registro del Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', async () => {
    try {
      const registration = await navigator.serviceWorker.register('../sw.js');
      console.log('Service Worker registrado:', registration);
    } catch (err) {
      console.error('Error registrando Service Worker:', err);
    }
  });
}

// (Opcional) solicitar permisos de notificaciones para pruebas de push en DevTools
// Notification.requestPermission?.().then(result => console.log('Notification permission:', result));