console.log('SW funciona');

self.addEventListener('fetch', (currentEvent) => {
  console.log('Fetching', currentEvent);
});