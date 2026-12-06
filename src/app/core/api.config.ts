import { environment } from '../../environments/environment';

type AlbumRuntimeConfig = typeof globalThis & {
  ALBUM_CONFIG?: { apiUrl: string };
};

export const API_URL =
  (globalThis as AlbumRuntimeConfig).ALBUM_CONFIG?.apiUrl ?? environment.apiUrl;
