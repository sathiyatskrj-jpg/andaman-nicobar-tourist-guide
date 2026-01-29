
import { GoogleGenAI } from "@google/genai";

// FIX: Per guidelines, initialize GoogleGenAI directly with process.env.API_KEY and assume it's always available.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const model = 'gemini-3-flash-preview';

export const generateTripPlan = async (userPrompt: string): Promise<string> => {
  const systemInstruction = `You are an expert tour guide for the Andaman and Nicobar Islands, named 'Andaman Explorer AI'. 
  Your goal is to provide helpful, detailed, and friendly advice based on the user's request.
  - Format your response in clear, easy-to-read text.
  - Use headings, lists, and bold text where appropriate to structure the information.
  - Assume the user is a tourist and provide practical tips.
  - Be enthusiastic and encouraging.
  - Do not use markdown syntax like ### or **. Just use plain text with new lines for formatting.`;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: userPrompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
        topP: 0.95,
      }
    });
    
    if (response.text) {
      return response.text;
    } else {
      throw new Error("Received an empty response from the AI model.");
    }
  } catch (error) {
    console.error("Error generating trip plan with Gemini API:", error);
    throw new Error("Failed to communicate with the AI model.");
  }
};
