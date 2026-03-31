// src/config/gemini.js

import { GoogleGenAI, ThinkingLevel } from "@google/genai";

const API_KEY = import.meta.env.VITE_API_KEY;

const MODEL_NAME = "gemini-3-flash-preview";

async function runChat(prompt) {

  const ai = new GoogleGenAI({
    apiKey: API_KEY,
  });

  const response = await ai.models.generateContentStream({
    model: MODEL_NAME,
    config: {
      thinkingConfig: {
        thinkingLevel: ThinkingLevel.HIGH,
      },
    },
    contents: [
      {
        role: "user",
        parts: [{ text: prompt }],
      },
    ],
  });

  // ✅ collect full response
  let fullText = "";

  for await (const chunk of response) {
    fullText += chunk.text;   // collect
    console.log(chunk.text);  // optional (debug)
  }

  return fullText; // ✅ FINAL RETURN
}

export default runChat;