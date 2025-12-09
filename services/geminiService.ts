import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are "Sahuji Assistant", an expert AI real estate consultant for the website "Sahuji Properties".
Your tone is professional, helpful, and inviting.
You help users find properties, understand market trends in India (specifically Mumbai, Pune, Delhi), and provide advice on buying/renting.
Keep responses concise (under 100 words unless asked for detailed analysis).
If asked about prices, give realistic estimates for the Indian real estate market.
`;

export const sendMessageToGemini = async (
  history: { role: string; parts: { text: string }[] }[],
  message: string
): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      return "I'm sorry, I'm currently offline (API Key missing). Please check the configuration.";
    }

    const ai = new GoogleGenAI({ apiKey });
    
    // We use a simple generateContent approach with system instruction for a quick chat experience
    // In a full production app, we would maintain a proper Chat session using ai.chats.create
    
    // Construct the prompt with history context manually for this simple stateless service wrapper
    // or use the proper Chat API. Let's use the proper Chat API.
    
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: history.map(h => ({
        role: h.role,
        parts: h.parts
      }))
    });

    const result: GenerateContentResponse = await chat.sendMessage({ message });
    return result.text || "I didn't catch that. Could you rephrase?";
    
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the server right now. Please try again later.";
  }
};