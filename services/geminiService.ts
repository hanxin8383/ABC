import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
};

export const getWordDeepDive = async (word: string): Promise<string> => {
  const ai = getClient();
  if (!ai) return "AI Configuration Missing. Please check API Key.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide a short, fascinating etymology or "fun fact" about the English word "${word}". Keep it under 50 words. Tone: Relaxed and educational.`,
    });
    
    return response.text || "No insights found.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Could not retrieve AI insights at this moment.";
  }
};
