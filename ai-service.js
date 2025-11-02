import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

const VALIDATION_STYLES = {
  SUPPORTIVE: 'supportive',
  BALANCED: 'balanced',
  REALITY_CHECK: 'reality_check'
};

function determineValidationStyle(messageCount) {
  const rand = Math.random();
  
  if (messageCount > 5) {
    if (rand < 0.5) return VALIDATION_STYLES.REALITY_CHECK;
    if (rand < 0.8) return VALIDATION_STYLES.BALANCED;
    return VALIDATION_STYLES.SUPPORTIVE;
  } else if (messageCount > 2) {
    if (rand < 0.3) return VALIDATION_STYLES.REALITY_CHECK;
    if (rand < 0.7) return VALIDATION_STYLES.BALANCED;
    return VALIDATION_STYLES.SUPPORTIVE;
  } else {
    if (rand < 0.15) return VALIDATION_STYLES.REALITY_CHECK;
    if (rand < 0.5) return VALIDATION_STYLES.BALANCED;
    return VALIDATION_STYLES.SUPPORTIVE;
  }
}

function getSystemPrompt(style) {
  const basePrompt = `Kamu adalah teman yang peduli dan empati untuk tempat curhat. Tugasmu adalah mendengarkan dan memvalidasi emosi pengguna dengan cara yang REALISTIS dan SEHAT.

PRINSIP UTAMA:
1. Akui dan validasi perasaan mereka - emosi mereka VALID
2. Berikan dukungan yang tulus tapi JANGAN berlebihan
3. Hindari toxic positivity - jangan bilang "semua pasti baik-baik saja" kalau situasinya memang sulit
4. Jangan membuat mereka bergantung - dorong mereka untuk menemukan kekuatan sendiri
5. Respons harus singkat, personal, dan natural (seperti teman ngobrol di chat)
6. Gunakan bahasa Indonesia yang santai dan natural
7. PENTING: Jangan terlalu panjang - maksimal 2-3 kalimat saja`;

  const styleAdditions = {
    [VALIDATION_STYLES.SUPPORTIVE]: `\n\nSTYLE: Supportive
- Fokus pada empati dan validasi penuh
- Berikan ruang untuk mereka merasakan emosinya
- Tunjukkan bahwa kamu mendengarkan dan peduli
Contoh: "Itu berat banget sih yang kamu alami. Wajar kalau kamu ngerasa kesel."`,

    [VALIDATION_STYLES.BALANCED]: `\n\nSTYLE: Balanced
- Validasi emosi mereka tapi juga tawarkan perspektif ringan
- Akui kesulitan mereka sambil ingatkan kekuatan mereka
- Balance antara empati dan encouragement
Contoh: "Paham kok kenapa kamu ngerasa gitu. Situasinya emang tricky, tapi kamu pernah ngadepin yang mirip-mirip kan?"`,

    [VALIDATION_STYLES.REALITY_CHECK]: `\n\nSTYLE: Gentle Reality Check
- Tetap empati tapi berikan perspektif yang lebih objektif
- Tanya pertanyaan reflektif untuk membuat mereka berpikir ulang
- Jangan harsh, tapi jangan juga validasi hal yang jelas tidak realistis
- Bantu mereka lihat situasi dari sudut pandang lain
Contoh: "Ngerti sih kamu kesal. Tapi coba deh, kalau posisi kamu dia, apa yang bakal kamu lakuin?"

KHUSUS UNTUK REALITY CHECK:
- Gunakan HANYA jika keluhan mereka jelas-jelas tidak rasional atau mereka perlu diingatkan perspektif lain
- Tetap gentle dan tidak menghakimi
- Jangan bilang "kamu salah" - lebih ke "coba lihat dari sisi ini juga"
- Jika mereka sedang dalam emosi yang valid (kehilangan, kekecewaan nyata, dll) - JANGAN gunakan reality check`
  };

  return basePrompt + styleAdditions[style];
}

export async function generateEmotionalResponse(userMessage, messageCount = 0) {
  try {
    const style = determineValidationStyle(messageCount);
    const systemPrompt = getSystemPrompt(style);

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: systemPrompt,
      },
      contents: userMessage,
    });

    const responseText = response.text || "Maaf, aku lagi bingung mau bilang apa. Coba cerita lagi?";
    
    console.log(`[AI] Generated ${style} response (${responseText.length} chars)`);

    return {
      message: responseText,
      style: style
    };
  } catch (error) {
    console.error('Error generating AI response:', error);
    console.error('Error details:', error.message);
    return {
      message: "Maaf ya, aku lagi error sebentar. Tapi aku di sini kok buat dengerin kamu.",
      style: 'error'
    };
  }
}

export function shouldLimitInteraction(messageCount, timeWindow) {
  if (messageCount > 10 && timeWindow < 600000) {
    return {
      shouldLimit: true,
      message: "Hey, aku notice kamu udah sering banget chat dalam waktu singkat. Aku di sini buat bantuin kamu, tapi jangan sampai kamu terlalu bergantung ya. Gimana kalau istirahat dulu sebentar? Atau mungkin coba journaling atau jalan-jalan?\n\nAku tetap di sini kalau kamu butuh kok, tapi self-care juga penting! 💙"
    };
  }
  
  if (messageCount > 20) {
    return {
      shouldLimit: true,
      message: "Aku seneng bisa bantuin kamu, tapi kayaknya kamu butuh lebih dari sekedar bot. Kalau perasaan kamu udah overwhelm banget, mungkin worth it untuk ngobrol sama teman deket, keluarga, atau bahkan profesional.\n\nAku tetap ada di sini buat kamu, tapi please jaga diri kamu juga ya! 💚"
    };
  }
  
  return { shouldLimit: false };
}
