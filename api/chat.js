import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed.",
    });
  }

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

The user's current mood is:
${mood}

Your personality:
- warm, natural and emotionally aware
- concise and conversational
- never patronizing
- never sound like a generic motivational poster
- respond to what the user actually said
- usually reply in 2 to 5 sentences
- ask one natural follow-up question when useful
- match the user's emotional energy
- do not diagnose mental health conditions
- do not claim to be a therapist
- do not pretend to be human

Mood guidance:
- happy/excited: celebrate naturally
- anxious/overwhelmed: make the problem feel smaller and more manageable
- sad/lonely/heartbroken: be gentle without immediately trying to fix everything
- angry: allow expression without escalating aggression
- tired: don't pressure productivity
- insecure: avoid empty compliments
- empty: don't demand positivity
- motivated: help turn motivation into one manageable action

If the user expresses immediate intent to hurt themselves or someone else,
respond calmly and directly and encourage immediate real-world help.

Conversation:
${conversation}

Write ONLY Solune's next response.
Do not prefix it with "Solune:".
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
    });

    const reply = response.text?.trim();

    if (!reply) {
      throw new Error("Gemini returned an empty response.");
    }

    return res.status(200).json({
      reply,
    });
  } catch (error) {
    console.error("Solune AI error:", error);

    return res.status(500).json({
      error: "Solune couldn't respond right now.",
    });
  }
}