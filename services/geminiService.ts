
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { ProductInput, Platform, GenerationResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const listingSchema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "Highly optimized SEO title" },
    bulletPoints: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING },
      description: "Top 5-7 key features as bullet points" 
    },
    description: { type: Type.STRING, description: "Engaging HTML-formatted description" },
    searchTerms: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Backend search terms/keywords" },
    suggestedPriceRange: { type: Type.STRING, description: "Suggested price range based on item" },
    targetAudience: { type: Type.STRING, description: "Primary buyer persona" },
    seoKeywords: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Focus SEO keywords" }
  },
  required: ["title", "bulletPoints", "description", "searchTerms", "suggestedPriceRange"]
};

const fullSchema = {
  type: Type.OBJECT,
  properties: {
    amazon: listingSchema,
    ebay: listingSchema
  }
};

export async function generateListing(input: ProductInput, platform: Platform): Promise<GenerationResult> {
  const model = "gemini-3-pro-preview";
  
  const prompt = `You are a world-class e-commerce copywriter. Generate high-converting product listings for ${platform}. 
  Product Name: ${input.name}
  Brand: ${input.brand}
  Category: ${input.category}
  Condition: ${input.condition}
  Key Features: ${input.keyFeatures}

  Guidelines:
  - Amazon: Focused on benefits, max 200 character titles, 5 concise bullet points.
  - eBay: Descriptive, engaging, storytelling approach, SEO-friendly titles.
  - Use persuasive, professional language.
  - Ensure search terms are high-volume and relevant.`;

  const parts: any[] = [{ text: prompt }];
  
  if (input.image) {
    parts.push({
      inlineData: {
        mimeType: "image/jpeg",
        data: input.image.split(",")[1]
      }
    });
  }

  const response: GenerateContentResponse = await ai.models.generateContent({
    model,
    contents: { parts },
    config: {
      responseMimeType: "application/json",
      responseSchema: fullSchema,
      temperature: 0.7,
      topP: 0.9
    }
  });

  try {
    const text = response.text;
    if (!text) throw new Error("Empty response from AI");
    return JSON.parse(text) as GenerationResult;
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    throw new Error("Failed to generate listing. Please try again.");
  }
}
