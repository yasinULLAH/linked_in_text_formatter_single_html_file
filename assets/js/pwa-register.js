// Registers the service worker (sw.js, project root) and applies updates.
// Loaded as a module from index.html and offline.html.
import { Workbox } from 'https://storage.googleapis.com/workbox-cdn/releases/7.0.0/workbox-window.prod.mjs';

const swUrl = new URL('../../sw.js', import.meta.url).href;
const wb = new Workbox(swUrl, { updateViaCache: 'none' });

wb.addEventListener('waiting', () => {
    wb.messageSW({ type: 'SKIP_WAITING' });
});

wb.addEventListener('controlling', (event) => {
    if (event.isUpdate) {
        window.location.reload();
    }
});

wb.register();
