# 🤖 Discord Emotion Validation Bot

Bot Discord untuk pelampiasan emosi dengan validasi AI yang **realistis** dan **seimbang**. Didesain untuk membantu Anda melampiaskan emosi tanpa membuat Anda bergantung berlebihan.

## ✨ Fitur Utama

### 1. **Validasi Emosi yang Realistis**
Bot ini tidak hanya bilang "semua baik-baik saja". Bot akan:
- ✅ Mengakui perasaan Anda dengan tulus
- ✅ Memberikan validasi yang **realistis**, bukan toxic positivity
- ✅ Kadang memberikan perspektif objektif ketika diperlukan

### 2. **Tiga Style Respons**
Bot secara dinamis memilih style berdasarkan frekuensi interaksi:

- **Supportive** (70% awal): Fokus pada empati dan validasi penuh
- **Balanced** (50% mid): Validasi + perspektif ringan
- **Reality Check** (30% sering): Gentle reality check dengan tetap empati

### 3. **Anti-Ketergantungan**
- 🛡️ Rate limiting otomatis setelah 10+ interaksi dalam waktu singkat
- 💬 Reminder setelah 5 interaksi tentang keterbatasan bot
- 🚦 Saran untuk istirahat atau seek professional help jika terlalu sering

## 🚀 Cara Menggunakan

### Metode 1: Mention Bot di Server
```
@BotName aku lagi sedih banget hari ini
```

### Metode 2: Kirim DM Langsung
Kirim pesan langsung ke bot tanpa perlu mention

## 📋 Setup Discord Bot

### 1. Buat Discord Bot
1. Kunjungi [Discord Developer Portal](https://discord.com/developers/applications)
2. Klik **"New Application"**
3. Beri nama (contoh: "Emotion Support Bot")
4. Pergi ke tab **"Bot"** → Klik **"Add Bot"**

### 2. Setting Bot Permissions
Di tab **"Bot"**, aktifkan:
- ✅ **MESSAGE CONTENT INTENT** (WAJIB!)
- ✅ **Server Members Intent** (opsional)

### 3. Invite Bot ke Server
1. Pergi ke tab **"OAuth2"** → **"URL Generator"**
2. Pilih scope: **bot**
3. Pilih permissions:
   - Send Messages
   - Read Messages/View Channels
   - Read Message History
4. Copy URL dan buka di browser untuk invite bot

## 🔧 Environment Variables

Bot memerlukan 2 API keys:

| Variable | Deskripsi | Link |
|----------|-----------|------|
| `DISCORD_BOT_TOKEN` | Token bot dari Discord Developer Portal | [Get Token](https://discord.com/developers/applications) |
| `GEMINI_API_KEY` | API key Google Gemini (GRATIS) | [Get Key](https://aistudio.google.com/apikey) |

## 💡 Contoh Interaksi

**User:** "Aku baru putus, rasanya dunia berakhir"
**Bot:** "Itu berat banget sih yang kamu alami. Wajar kalau kamu ngerasa sakit banget sekarang."

**User (5x interaksi):** "Bos aku tuh selalu disalahin padahal ga salah"
**Bot:** "Paham kok kenapa kamu kesel. Tapi coba deh, apa yang bisa kamu control dari situasi ini?"

**User (10+ interaksi cepat):**
**Bot:** "Hey, aku notice kamu udah sering banget chat dalam waktu singkat. Gimana kalau istirahat dulu sebentar?"

## 🎯 Filosofi Bot

Bot ini didesain dengan prinsip:
1. **Empati Tulus** - Perasaan Anda valid dan akan didengar
2. **Realistis** - Tidak memberikan false hope atau toxic positivity
3. **Empowering** - Mendorong Anda menemukan kekuatan sendiri
4. **Boundaries** - Mengingatkan bahwa bot punya keterbatasan

## ⚠️ Disclaimer

Bot ini **BUKAN** pengganti bantuan profesional. Jika Anda mengalami:
- Depresi berkepanjangan
- Pikiran untuk menyakiti diri sendiri
- Krisis mental health

Silakan hubungi:
- **Telepon Sahabat**: 119 ext. 8
- **Sejiwa**: 119 ext. 9
- Profesional kesehatan mental

## 📝 Teknologi

- **Platform**: Replit
- **Runtime**: Node.js (ES Modules)
- **Discord Library**: Discord.js v14
- **AI Model**: Google Gemini 2.5 Flash
- **Bahasa**: JavaScript

## 📄 License

ISC License - Feel free to use and modify!

---

💙 **Ingat**: Anda pantas didengar, tapi jangan lupa jaga diri Anda juga!
