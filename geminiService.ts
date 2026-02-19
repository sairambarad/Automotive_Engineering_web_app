
import { GoogleGenAI } from "@google/genai";

/**
 * Engineering assistant service using the Google GenAI SDK.
 * Provides contextual automotive engineering advice based on user mode.
 */
export const askEngineeringAssistant = async (query: string, component: string, mode: string) => {
  try {
    // Always use new GoogleGenAI with named parameter apiKey from process.env.API_KEY
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Using gemini-3-pro-preview for complex engineering reasoning tasks
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `User Mode: ${mode}. Target Component: ${component}. Question: ${query}`,
      config: {
        systemInstruction: `You are a world-class automotive research and development engineer. 
        Structure your responses with professional formatting using Markdown (headers, bullet points, bolding).
        
        If mode is KID: Explain using metaphors, simple words, and friendly tone. Use emojis occasionally.
        If mode is STUDENT: Focus on physics, mechanical principles, and standard engineering terminology. Use structured lists for key concepts.
        If mode is ENGINEER: Provide highly technical, data-driven, and research-focused answers. Include material properties, failure mode analysis (FMEA), manufacturing considerations, and specific industry terminology. Use sub-headers to organize complex technical sections.`,
        temperature: 0.7,
      },
    });

    // Directly access the .text property from GenerateContentResponse
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The engineering assistant is currently recalibrating. Please try again.";
  }
};