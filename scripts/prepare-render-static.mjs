import { copyFile } from 'node:fs/promises';

const browserOutput = new URL('../dist/taller-9-ddaw/browser/', import.meta.url);
await copyFile(
  new URL('index.csr.html', browserOutput),
  new URL('index.html', browserOutput),
);
