# Setup Groq API Key

AI Assistant saat ini menampilkan error karena `GROQ_API_KEY` belum dikonfigurasi.

## Langkah Setup (5 menit):

### 1. Dapatkan API Key Gratis

1. Buka browser dan kunjungi: **https://console.groq.com/**
2. Klik **"Sign Up"** atau **"Get Started"** (gratis, tidak perlu kartu kredit)
3. Login dengan Google/GitHub atau email
4. Setelah login, klik **"API Keys"** di sidebar kiri
5. Klik **"Create API Key"**
6. Beri nama (contoh: "Dashboard AI")
7. Klik **"Submit"**
8. **COPY** API key yang muncul (format: `gsk_...`)

### 2. Tambahkan ke File .env

1. Buka file `.env` di root project
2. Cari baris:
   ```
   GROQ_API_KEY="your-groq-api-key-here"
   ```
3. Ganti dengan API key yang sudah di-copy:
   ```
   GROQ_API_KEY="gsk_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
   ```
4. **SAVE** file `.env`

### 3. Restart Development Server

1. Stop server yang sedang running (Ctrl+C di terminal)
2. Jalankan lagi:
   ```bash
   npm run dev
   ```
   atau
   ```bash
   bun dev
   ```

### 4. Test Chat

1. Refresh browser (F5)
2. Login ke dashboard
3. Klik icon chat di pojok kanan bawah
4. Ketik: "halo" atau "siapa saya?"
5. AI seharusnya sudah bisa merespons!

## Troubleshooting

### Error: "API key belum dikonfigurasi"
- Pastikan sudah save file `.env`
- Pastikan sudah restart dev server
- Cek tidak ada typo di nama variable

### Error: "Invalid API key"
- Pastikan API key di-copy dengan benar (harus dimulai dengan `gsk_`)
- Coba generate API key baru di Groq Console

### Chat masih error setelah setup
- Buka browser console (F12) untuk lihat error detail
- Cek koneksi internet
- Pastikan tidak ada firewall yang block groq.com

## Free Tier Limits

Groq free tier sangat generous:
- **30 requests per minute**
- **14,400 requests per day**
- Cukup untuk development dan testing

## Keamanan

- ✅ API key disimpan di `.env` (tidak di-commit ke git)
- ✅ API key hanya digunakan di server-side
- ✅ Client tidak bisa akses API key
- ⚠️ Jangan share API key ke orang lain
- ⚠️ Jangan commit file `.env` ke repository public

## Link Penting

- Groq Console: https://console.groq.com/
- Groq Documentation: https://console.groq.com/docs
- Groq Playground: https://console.groq.com/playground
