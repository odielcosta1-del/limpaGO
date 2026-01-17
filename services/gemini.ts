
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getCleaningAdvice(task: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Dê uma dica rápida e profissional de limpeza para: ${task}. Seja conciso e use português do Brasil.`,
    });
    return response.text || "Mantenha o ambiente arejado para melhores resultados.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Use produtos neutros para não danificar superfícies.";
  }
}

export async function summarizeProfile(description: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Resuma o seguinte perfil de diarista em uma frase curta de impacto: ${description}`,
    });
    return response.text;
  } catch (error) {
    return description;
  }
}
