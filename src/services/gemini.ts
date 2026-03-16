import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function getCareerAdvice(prompt: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: [{ parts: [{ text: `You are an expert career counselor for Indian students who have just finished 12th grade. 
      Provide helpful, encouraging, and accurate advice. 
      If the user asks about streams (PCM, PCB, Commerce, Arts), suggest specific high-growth careers.
      Keep responses concise and formatted with markdown.
      
      User Question: ${prompt}` }] }],
    });
    return response.text || "I'm sorry, I couldn't process that. Please try again.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having trouble connecting to my AI brain right now. Please try again later!";
  }
}
