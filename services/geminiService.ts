
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export async function explainPattern(pattern: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Explain the DSA pattern: "${pattern}". 
      Format:
      1. Core Logic (1 sentence)
      2. When to use (3 bullet points)
      3. Common Pitfalls (2 bullet points)
      4. CP Optimization tip.
      Keep it brief and for a senior software engineer.`,
    });
    return response.text || "Failed to generate explanation.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error connecting to AI. Please check your network.";
  }
}

export async function generateMockQuestion(day: number, weapon: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Act as a Meta/Google Interviewer. Generate a Medium-difficulty DSA interview question focused on Day ${day}'s weapon: "${weapon}".
      Provide:
      1. Problem Statement
      2. Input/Output examples
      3. One tricky edge case
      Do not provide the solution immediately.`,
    });
    return response.text || "Failed to generate question.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error connecting to AI.";
  }
}
