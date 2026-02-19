
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateArticleDraft = async (topic: string, prompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a professional ${topic} writer for a high-end newsletter. 
      Generate a compelling article based on this idea: "${prompt}". 
      Format the output as clear Markdown text with a title and body.`,
      config: {
        temperature: 0.7,
        topP: 0.95,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Generation Error:", error);
    return "Error generating content. Please check your API key.";
  }
};

export const polishArticle = async (content: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Please edit and improve this newsletter article for clarity, tone, and professional engagement. Maintain the original message: \n\n ${content}`,
      config: {
        temperature: 0.3,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Polish Error:", error);
    return content;
  }
};
