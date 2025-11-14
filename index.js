import express from "express"; // tambahin ini
import { getDiscordClient } from "./discord-auth.js";
import { generateEmotionalResponse, shouldLimitInteraction } from "./ai-service.js";
import { trackInteraction, getUserStats } from "./rate-limiter.js";

const BOT_PREFIX = "!";

// === tambahkan web server sederhana biar bisa di-ping ===
const app = express();
app.get("/", (req, res) => {
  res.send("✅ Discord Emotion Bot is alive!");
});

const PORT = process.env.PORT || 3000
app.listen(3000, () => {
  console.log("🌐 Web server running on port 3000 (for UptimeRobot ping)");
});
// =========================================================

async function main() {
  console.log("🤖 Starting Discord Emotion Validation Bot...");

  try {
    console.log("Authenticating with Discord...");
    const client = await getDiscordClient();
    console.log("Successfully connected to Discord!");

    client.on("ready", () => {
      console.log(`Bot is ready! Logged in as ${client.user.tag}`);
      console.log(`Bot akan merespons mention atau DM`);
      console.log(`Contoh: @${client.user.username} atau kirim DM langsung`);
    });

    client.on("messageCreate", async (message) => {
      if (message.author.bot) return;

      const isDM = message.channel.type === 1;
      const isMentioned = message.mentions.has(client.user);

      if (!isDM && !isMentioned) return;

      const userId = message.author.id;
      const userMessage = message.content
        .replace(new RegExp(`<@!?${client.user.id}>`), "")
        .trim();

      if (!userMessage) {
        await message.reply("Hey! Ada yang mau diceritain? Aku siap dengerin kok 😊");
        return;
      }

      const { count, timeWindow } = trackInteraction(userId);

      const limitCheck = shouldLimitInteraction(count, timeWindow);
      if (limitCheck.shouldLimit) {
        await message.reply(limitCheck.message);
        return;
      }

      await message.channel.sendTyping();

      try {
        const { message: aiResponse, style } = await generateEmotionalResponse(
          userMessage,
          count
        );

        await message.reply(aiResponse);

        if (count === 5) {
          setTimeout(async () => {
            await message.channel.send(
              "Btw, aku seneng bisa bantuin kamu ngobrol. Tapi inget ya, aku cuma bot. " +
              "Kalau kamu butuh bantuan lebih serius, jangan ragu untuk reach out ke orang terdekat atau profesional ya! 💙"
            );
          }, 2000);
        }

        console.log(`📨 [${message.author.tag}] Style: ${style} | Count: ${count}`);

      } catch (error) {
        console.error("Error processing message:", error);
        await message.reply(
          "Maaf ya, aku lagi error sebentar. Tapi aku di sini kok kalau kamu mau cerita lagi nanti!"
        );
      }
    });

    client.on("error", (error) => {
      console.error("Discord client error:", error);
    });

  } catch (error) {
    console.error("❌ Failed to start bot:", error);
    process.exit(1);
  }
}

main();
