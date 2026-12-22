# GOWA Desktop

Aplikasi Windows berbasis Electron yang menjalankan backend Go GOWA secara lokal.

## Persyaratan pengembangan

- Windows 10/11 64-bit
- Node.js dan npm
- Go sesuai versi yang digunakan repository

## Menjalankan mode pengembangan

Dari folder ini:

```bash
npm install
npm run dev
```

Perintah `dev` mengompilasi backend Go dari folder `src` repository menjadi `desktop/build/gowa.exe`, lalu membuka Vite dan Electron.

## Membuat installer Windows

```bash
npm install
npm run dist:win
```

Installer NSIS akan dibuat di folder `release`.

## Penyimpanan data

Database, sesi WhatsApp, media, dan file penyimpanan backend berada di direktori data aplikasi Electron (folder userData Windows). Backend hanya bind ke `127.0.0.1:3000`.

Log backend berada di `logs/backend.log` di dalam direktori data aplikasi.
