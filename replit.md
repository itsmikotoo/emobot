# Discord Emotion Validation Bot

## Overview
Bot Discord untuk pelampiasan emosi dengan validasi AI yang realistis dan seimbang. Bot ini menggunakan Google Gemini AI untuk memberikan respons yang empatis namun tetap mendorong pengguna untuk tidak bergantung berlebihan.

## Fitur Utama
- **Validasi Emosi yang Realistis**: Mengakui perasaan pengguna dengan tiga style berbeda (Supportive, Balanced, Reality Check)
- **Anti-Ketergantungan**: Rate limiting dan variasi respons untuk mencegah over-dependence
- **Bahasa Natural**: Respons dalam bahasa Indonesia yang santai dan personal
- **Smart Detection**: Otomatis menyesuaikan style respons berdasarkan frekuensi interaksi

## Teknologi
- **Runtime**: Node.js (ES Modules)
- **Discord API**: Discord.js v14
- **AI Model**: Google Gemini 2.5 Flash (GRATIS)
- **Platform**: Replit

## Cara Kerja
1. Bot merespons mention (@bot) di server atau DM langsung
2. AI menganalisis pesan dan memilih style validasi yang sesuai
3. Sistem tracking mencatat interaksi untuk mencegah ketergantungan
4. Setelah 5 interaksi, bot memberi gentle reminder tentang keterbatasannya
5. Rate limiting aktif setelah 10+ interaksi dalam waktu singkat

## Struktur File
- `index.js` - Main bot logic dan event handlers
- `discord-auth.js` - Discord authentication menggunakan Replit connector
- `ai-service.js` - Gemini AI integration dan prompt engineering
- `rate-limiter.js` - User interaction tracking dan rate limiting

## Environment Variables
- `DISCORD_BOT_TOKEN` - Discord bot token dari Developer Portal
- `GEMINI_API_KEY` - Google Gemini API key (gratis dari aistudio.google.com)

## Cara Menggunakan Bot
1. Invite bot ke Discord server Anda
2. Mention bot dengan pesan Anda: `@BotName aku lagi sedih banget hari ini`
3. Atau kirim DM langsung ke bot
4. Bot akan merespons dengan validasi yang empatis dan realistis

## Recent Changes
- 2025-11-02: Initial setup dengan Gemini AI integration
- 2025-11-02: Implementasi rate limiting dan anti-dependency features
- 2025-11-02: Discord bot authentication dengan bot token
- 2025-11-02: Fixed Gemini API call format untuk proper integration
- 2025-11-02: Added comprehensive logging untuk AI responses

## User Preferences
- Bahasa: Indonesia
- Style: Santai dan natural, seperti ngobrol dengan teman
- Response length: Singkat (2-3 kalimat maksimal)
