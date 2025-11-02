# 📖 Panduan Setup Bot Discord

## 🚀 Langkah 1: Buat Discord Bot Application

1. Kunjungi [Discord Developer Portal](https://discord.com/developers/applications)
2. Login dengan akun Discord Anda
3. Klik tombol **"New Application"**
4. Beri nama aplikasi Anda (contoh: "Emotion Support Bot")
5. Klik **"Create"**

## 🤖 Langkah 2: Setup Bot

1. Di sidebar kiri, klik **"Bot"**
2. Klik **"Add Bot"** → Confirm dengan **"Yes, do it!"**
3. Di bagian **"Token"**, klik **"Reset Token"** atau **"Copy"**
4. **SIMPAN TOKEN INI!** Anda akan memasukkannya ke Replit Secrets

### ⚠️ PENTING: Aktifkan Intents

Masih di halaman Bot, scroll ke bawah ke bagian **"Privileged Gateway Intents"**:

- ✅ **MESSAGE CONTENT INTENT** (WAJIB!)
- ✅ **SERVER MEMBERS INTENT** (Opsional)

Klik **"Save Changes"**

## 🔑 Langkah 3: Setup API Keys di Replit

### Discord Bot Token
1. Di Replit, buka tab **"Secrets"** (🔒 icon di sidebar)
2. Klik **"+ Create new secret"**
3. Key: `DISCORD_BOT_TOKEN`
4. Value: Paste token dari Discord Developer Portal
5. Klik **"Add secret"**

### Gemini API Key (GRATIS!)
1. Kunjungi [Google AI Studio](https://aistudio.google.com/apikey)
2. Login dengan akun Google
3. Klik **"Create API Key"** atau **"Get API Key"**
4. Copy API key yang muncul
5. Di Replit Secrets:
   - Key: `GEMINI_API_KEY`
   - Value: Paste API key dari Google AI Studio
   - Klik **"Add secret"**

## 🔗 Langkah 4: Invite Bot ke Server Discord

1. Kembali ke [Discord Developer Portal](https://discord.com/developers/applications)
2. Pilih aplikasi bot Anda
3. Di sidebar kiri, klik **"OAuth2"** → **"URL Generator"**

### Pilih Scopes:
- ✅ **bot**

### Pilih Bot Permissions:
- ✅ **Read Messages/View Channels**
- ✅ **Send Messages**
- ✅ **Read Message History**

4. **Copy URL** yang muncul di bagian bawah
5. **Paste URL** di browser dan pilih server Discord Anda
6. Klik **"Authorize"**

## ▶️ Langkah 5: Jalankan Bot

1. Di Replit, pastikan workflow **"discord-bot"** sedang running
2. Check console untuk melihat pesan:
   ```
   ✅ Bot is ready! Logged in as YourBotName#1234
   ```
3. Bot Anda sudah aktif!

## 🎯 Cara Menggunakan Bot

### Method 1: Mention di Server
```
@YourBotName aku lagi sedih banget hari ini
```

### Method 2: Direct Message (DM)
Kirim pesan langsung ke bot tanpa perlu mention:
```
aku lagi stress banget karena tugas menumpuk
```

## 🔧 Troubleshooting

### Bot tidak merespons di DM
- Pastikan **MESSAGE CONTENT INTENT** sudah diaktifkan
- Pastikan bot sudah online (check console log)

### Bot merespons dengan error
- Check Replit console untuk error details
- Pastikan kedua API keys sudah benar
- Pastikan Gemini API key masih valid

### Bot tidak online
- Check apakah workflow sedang running
- Restart workflow jika perlu
- Pastikan DISCORD_BOT_TOKEN benar

## 💡 Tips

1. **Test di DM dulu** sebelum menggunakan di server publik
2. **Monitor console logs** untuk melihat style respons yang digunakan
3. **Rate limiting** akan aktif setelah 10+ interaksi cepat
4. Bot akan memberi **reminder** setelah 5 interaksi

## 📞 Support

Jika ada masalah:
1. Check console logs di Replit
2. Pastikan semua environment variables sudah benar
3. Verify bot permissions di Discord server

---

🎉 **Selamat! Bot Discord Anda sudah siap digunakan!**
