# ⚠️ AI Chat Error - Quick Fix

## Masalah Saat Ini

Chat menampilkan error: **"Sorry, I encountered an error. Please try again."**

## Penyebab

`GROQ_API_KEY` belum dikonfigurasi di file `.env`

## Solusi Cepat (5 Menit)

### Step 1: Dapatkan API Key (GRATIS)

1. **Buka:** https://console.groq.com/
2. **Sign up** dengan Google/GitHub (gratis, tanpa kartu kredit)
3. Setelah login, klik **"API Keys"** di menu kiri
4. Klik **"Create API Key"**
5. Beri nama: "Dashboard AI"
6. **COPY** API key yang muncul (dimulai dengan `gsk_...`)

### Step 2: Update File .env

1. Buka file `.env` di root project
2. Cari baris ini:
   ```
   GROQ_API_KEY="your-groq-api-key-here"
   ```
3. Ganti dengan API key yang baru di-copy:
   ```
   GROQ_API_KEY="gsk_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
   ```
4. **SAVE** file (Ctrl+S)

### Step 3: Restart Server

Di terminal, tekan **Ctrl+C** untuk stop server, lalu jalankan lagi:

```bash
npm run dev
```

atau jika pakai bun:

```bash
bun dev
```

### Step 4: Test

1. **Refresh** browser (F5)
2. Klik icon **chat** di pojok kanan bawah
3. Ketik: **"halo"**
4. AI seharusnya sudah bisa balas! ✅

## Verifikasi Setup

Cek di terminal server, seharusnya TIDAK ada pesan error seperti:
```
❌ GROQ_API_KEY belum dikonfigurasi!
```

Jika masih ada, berarti:
- File `.env` belum di-save
- Server belum di-restart
- Ada typo di nama variable

## Masih Error?

### Cek Browser Console

1. Tekan **F12** di browser
2. Buka tab **Console**
3. Coba kirim chat lagi
4. Lihat error message yang muncul

### Error Messages & Solusi

| Error Message | Solusi |
|--------------|--------|
| "API key belum dikonfigurasi" | Ikuti Step 1-3 di atas |
| "API key tidak valid" | Generate API key baru di Groq Console |
| "Unauthorized" | Logout dan login lagi |
| "Terlalu banyak request" | Tunggu 1 menit, ada rate limit |

## Butuh Bantuan?

Jika masih error setelah ikuti semua step:

1. Screenshot error di browser console (F12)
2. Screenshot terminal server
3. Cek file `.env` (jangan share API key!)

## Info Tambahan

- **Free tier:** 30 requests/menit (cukup banget!)
- **Model:** Llama 3.3 70B (sangat cepat & akurat)
- **Keamanan:** API key hanya di server, aman ✅
