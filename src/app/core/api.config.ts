type AlbumRuntimeConfig = typeof globalThis & {
  ALBUM_CONFIG?: { apiUrl: string };
};

export const API_URL =
  (globalThis as AlbumRuntimeConfig).ALBUM_CONFIG?.apiUrl ?? 'http://localhost:3000/api';
