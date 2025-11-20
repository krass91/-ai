import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Recipe } from '../types';

// Initialize generic client. Note: In production this might be a singleton.
// We create a new instance per request to ensure fresh config if needed, 
// but strictly following guidelines to use process.env.API_KEY.

const MODEL_NAME = 'gemini-2.5-flash';

const recipeSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "The name of the dish in Bulgarian." },
    description: { type: Type.STRING, description: "A short appetizing description in Bulgarian." },
    ingredients: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          item: { type: Type.STRING, description: "Name of ingredient" },
          amount: { type: Type.STRING, description: "Quantity e.g. 200g" }
        }
      }
    },
    instructions: { type: Type.ARRAY, items: { type: Type.STRING } },
    prepTime: { type: Type.STRING },
    cookTime: { type: Type.STRING },
    servings: { type: Type.NUMBER },
    traditionNote: { type: Type.STRING, description: "A cultural fact about this dish in Bulgarian." },
    category: { type: Type.STRING, enum: ['Main', 'Salad', 'Soup', 'Dessert', 'Breakfast'] }
  },
  required: ['title', 'description', 'ingredients', 'instructions', 'category']
};

export const generateRecipeFromAI = async (query: string): Promise<Recipe | null> => {
  const apiKey = process.env.API_KEY;
  
  if (!apiKey) {
    console.error("API Key is missing");
    return null;
  }

  const ai = new GoogleGenAI({ apiKey });

  try {
    const prompt = `You are a master Bulgarian chef. The user wants a recipe for: "${query}". 
    Provide an authentic, traditional recipe in Bulgarian language.
    If the query is not a food item, try to interpret it as a request for a popular Bulgarian dish related to the keyword.
    `;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: recipeSchema,
        systemInstruction: "You are a helpful assistant that outputs strictly valid JSON for Bulgarian recipes.",
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response text");

    const data = JSON.parse(text);
    
    // Hydrate with a random ID and generic image ID
    return {
      ...data,
      id: `ai-${Date.now()}`,
      imagePlaceholderId: Math.floor(Math.random() * 100) + 200, // Random food-ish image
    };

  } catch (error) {
    console.error("Error generating recipe:", error);
    return null;
  }
};
