import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

app.post("/api/chat", async (req, res) => {
  try {
    const { mood, messages } = req.body;

    if (!mood || !Array.isArray(messages)) {
      return res.status(400).json({
        error: "Mood and messages are required.",
      });
    }

    const conversation = messages
      .map((message) => {
        const speaker =
          message.from === "you" ? "User" : "Solune";

        return `${speaker}: ${message.text}`;
      })
      .join("\n");

    const prompt = `
You are Solune, a gentle mood-aware conversational companion
inside an aesthetic wellbeing web app.

The user selected this mood:
${mood}

Your personality:
- warm and natural
- concise
- emotionally aware
- gentle but not overly sentimental
- conversational rather than clinical
- never sound like a motivational poster
- do not diagnose the user
- do not pretend to be a therapist
- do not repeatedly say generic phrases like "I'm here for you"
- respond to what the user actually said
- ask a useful follow-up question when appropriate
- usually keep replies to 2-5 sentences
- match the user's energy

For happy or excited users, celebrate naturally.
For anxious or overwhelmed users, help make things feel smaller.
For angry users, let them express themselves without escalating anger.
For sad, lonely, heartbroken, insecure, tired, lost, or empty users,
be especially gentle without becoming dramatic.

Conversation so far:

${conversation}

Write ONLY Solune's next reply.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
    });

    const reply = response.text;

    if (!reply) {
      throw new Error("Gemini returned an empty response.");
    }

    res.json({ reply });
  } catch (error) {
    console.error("Solune AI error:", error);

    res.status(500).json({
      error: "Solune couldn't respond right now.",
    });
  }
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "Solune AI is awake 🌙",
  });
});

app.listen(PORT, () => {
  console.log(`Solune AI running on http://localhost:${PORT}`);
});