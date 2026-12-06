const localHosts = ['localhost', '127.0.0.1', '::1', '[::1]'];
const hostname = globalThis.location?.hostname ?? '';

globalThis.ALBUM_CONFIG = {
  apiUrl: localHosts.includes(hostname)
    ? 'http://localhost:3000/api'
    : 'https://album-api-ysaw.onrender.com/api',
};
