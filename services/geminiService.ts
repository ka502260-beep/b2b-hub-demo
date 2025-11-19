import { GoogleGenAI, Type, Schema } from "@google/genai";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const analysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    summary: {
      type: Type.STRING,
      description: "A professional 1-sentence summary of the manufacturing request for the admin dashboard.",
    },
    recommendedMethod: {
      type: Type.STRING,
      description: "Recommended manufacturing method based on the description (e.g., CNC, 3D Printing).",
    },
    complexityLevel: {
      type: Type.STRING,
      description: "Estimated complexity: Low, Medium, or High.",
    },
    technicalFeedback: {
      type: Type.STRING,
      description: "Brief technical advice or questions the manufacturer should ask the client.",
    }
  },
  required: ["summary", "recommendedMethod", "complexityLevel"],
};

export const analyzeProjectRequirement = async (description: string, material: string, quantity: number) => {
  try {
    const prompt = `
      You are a senior manufacturing engineer. Analyze the following B2B production inquiry.
      
      Project Description: ${description}
      Material Requested: ${material}
      Quantity: ${quantity}

      Provide a structured analysis for the production team.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        systemInstruction: "You are a helpful B2B manufacturing assistant. Output strictly valid JSON.",
      },
    });

    if (response.text) {
      return JSON.parse(response.text);
    }
    return null;

  } catch (error) {
    console.error("Error analyzing project with Gemini:", error);
    return {
      summary: "AI analysis failed. Please review manually.",
      recommendedMethod: "Manual Review",
      complexityLevel: "Unknown",
      technicalFeedback: "N/A"
    };
  }
};