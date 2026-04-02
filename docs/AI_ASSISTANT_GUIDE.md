# AI Assistant Guide

## Overview

AI Assistant adalah fitur chat widget yang terintegrasi dengan Groq AI untuk membantu user berinteraksi dengan aplikasi. Assistant dapat mengakses data user/profile dan memberikan bantuan kontekstual.

## Features

- 🤖 Powered by Groq AI (Llama 3.3 70B)
- 💬 Floating chat widget
- 👤 Akses data user & profile
- ⚡ Response cepat
- 🎨 UI yang clean dan responsive

## Setup

### 1. Dapatkan Groq API Key

1. Kunjungi [Groq Console](https://console.groq.com/)
2. Sign up atau login
3. Buat API key baru
4. Copy API key

### 2. Konfigurasi Environment Variable

Tambahkan ke file `.env`:

```env
GROQ_API_KEY="your-groq-api-key-here"
```

### 3. Restart Development Server

```bash
npm run dev
```

## Cara Menggunakan

1. Login ke dashboard
2. Klik tombol chat di pojok kanan bawah (icon message)
3. Ketik pertanyaan atau perintah
4. AI akan merespons dengan informasi yang relevan

## Contoh Pertanyaan

- "Siapa saya?"
- "Kapan akun saya dibuat?"
- "Apa role saya?"
- "Apakah saya punya foto profil?"
- "Jelaskan fitur-fitur di dashboard ini"
- "Bagaimana cara mengubah profile?"

## Kemampuan AI Assistant

AI Assistant dapat:
- Mengakses informasi user (email, role, tanggal pembuatan akun)
- Mengakses informasi profile (foto profil)
- Menjawab pertanyaan umum tentang aplikasi
- Memberikan panduan penggunaan fitur
- Membantu troubleshooting

## Customization

### Mengubah Model AI

Edit `app/api/chat/route.ts`:

```typescript
model: 'llama-3.3-70b-versatile', // Ganti dengan model lain
```

Model Groq yang tersedia:
- `llama-3.3-70b-versatile` (recommended)
- `llama-3.1-70b-versatile`
- `mixtral-8x7b-32768`
- `gemma2-9b-it`

### Mengubah System Prompt

Edit bagian `systemPrompt` di `app/api/chat/route.ts` untuk mengubah personality atau instruksi AI.

### Menambah Data Context

Tambahkan data lain ke `userContext` di `app/api/chat/route.ts`:

```typescript
const userContext = `
User Information:
- Email: ${user.email}
- Role: ${user.role}
- Account created: ${user.createdAt.toLocaleDateString()}
- Has profile photo: ${user.profile?.fotoProfil ? 'Yes' : 'No'}
- Custom field: ${user.customField}
`
```

### Styling Chat Widget

Edit `components/ChatWidget.tsx` untuk mengubah tampilan, ukuran, atau posisi widget.

## Troubleshooting

### Chat tidak muncul

- Pastikan sudah login ke dashboard
- Clear browser cache
- Restart dev server

### Error "Unauthorized"

- Pastikan session masih valid
- Coba logout dan login kembali

### Error "Failed to process chat message"

- Cek GROQ_API_KEY sudah benar di `.env`
- Cek koneksi internet
- Cek quota Groq API (free tier ada limit)

### Response lambat

- Groq biasanya sangat cepat (<1 detik)
- Jika lambat, cek koneksi internet
- Coba ganti model yang lebih kecil

## API Endpoint

### POST /api/chat

Request:
```json
{
  "message": "Siapa saya?"
}
```

Response:
```json
{
  "reply": "Anda adalah user dengan email..."
}
```

## Security

- API key disimpan di server-side (tidak exposed ke client)
- Chat hanya bisa diakses oleh user yang sudah login
- Setiap request divalidasi dengan session
- User hanya bisa akses data mereka sendiri

## Limitations

- Free tier Groq: 30 requests/minute
- Max tokens per response: 1024
- Chat history tidak disimpan (reset setiap refresh)
- Tidak support file upload

## Future Enhancements

- [ ] Simpan chat history ke database
- [ ] Multi-turn conversation dengan context
- [ ] Support file/image upload
- [ ] Voice input/output
- [ ] Admin bisa chat dengan semua user data
- [ ] Export chat history
- [ ] Custom AI training dengan data aplikasi

## Resources

- [Groq Documentation](https://console.groq.com/docs)
- [Groq Models](https://console.groq.com/docs/models)
- [Groq Pricing](https://wow.groq.com/pricing/)
