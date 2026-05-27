import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AnalysisResult } from "../types";

const SYSTEM_INSTRUCTION = `
You are NeuroGraph, an advanced Graph Neural Network (GNN) simulation expert designed to detect fake news.
Your architecture combines BERT-based text embeddings with GraphSAGE propagation analysis.

When analyzing a news snippet, you must:
1. Analyze the linguistic patterns (semantics, sentiment, urgency).
2. Simulate a social propagation graph analysis (how likely is this to spread via bots vs humans).
3. Determine if the news is likely FAKE or REAL.
4. Provide a confidence score (0.0 to 1.0).
5. Estimate the number of propagation nodes involved in the spread (integer).
6. Provide a 'socialGraphRisk' score (0.0 to 1.0) indicating viral malicious potential.

Return PURE JSON matching the schema provided.
`;

const RESPONSE_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    isFake: { type: Type.BOOLEAN },
    confidence: { type: Type.NUMBER, description: "Float between 0 and 1" },
    nodes: { type: Type.INTEGER, description: "Estimated node count in propagation graph" },
    reasoning: { type: Type.STRING },
    socialGraphRisk: { type: Type.NUMBER, description: "Float between 0 and 1" }
  },
  required: ["isFake", "confidence", "nodes", "reasoning", "socialGraphRisk"]
};

export const fetchAvailableModels = async (apiKey: string): Promise<string[]> => {
  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
    if (!response.ok) throw new Error("Failed to fetch models");
    const data = await response.json();
    return data.models
      .map((m: any) => m.name.replace('models/', ''))
      .filter((n: string) => n.includes('gemini'));
  } catch (error) {
    console.error("Model fetch error:", error);
    // Fallback if API fails
    return ['gemini-2.0-flash', 'gemini-1.5-pro'];
  }
};

export const analyzeNewsWithGemini = async (
  apiKey: string,
  modelName: string,
  text: string
): Promise<AnalysisResult> => {
  const ai = new GoogleGenAI({ apiKey });
  
  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: [
        {
          role: 'user',
          parts: [{ text: `Analyze this news content for authenticity using GNN principles: "${text}"` }]
        }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: RESPONSE_SCHEMA,
        temperature: 0.2, // Low temp for analytical consistency
      }
    });

    const resultText = response.text;
    if (!resultText) throw new Error("No response from AI");
    
    return JSON.parse(resultText) as AnalysisResult;

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};