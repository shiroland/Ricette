
import { GoogleGenAI, Type } from "@google/genai";
import type { Recipe } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const recipeSchema = {
  type: Type.OBJECT,
  properties: {
    recipeName: { type: Type.STRING, description: "The name of the recipe." },
    description: { type: Type.STRING, description: "A short, enticing description of the dish." },
    prepTime: { type: Type.STRING, description: "Estimated preparation time (e.g., '15 minutes')." },
    cookTime: { type: Type.STRING, description: "Estimated cooking time (e.g., '30 minutes')." },
    servings: { type: Type.STRING, description: "Number of servings the recipe makes (e.g., '4 servings')." },
    ingredients: {
      type: Type.OBJECT,
      description: "Ingredients broken down by availability.",
      properties: {
        have: {
          type: Type.ARRAY,
          description: "Ingredients from the user's provided list.",
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "Ingredient name." },
              amount: { type: Type.STRING, description: "Amount of the ingredient (e.g., '1 cup')." },
            },
            required: ["name", "amount"],
          },
        },
        need: {
          type: Type.ARRAY,
          description: "Additional ingredients required for the recipe.",
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "Ingredient name." },
              amount: { type: Type.STRING, description: "Amount of the ingredient (e.g., '2 tbsp')." },
            },
            required: ["name", "amount"],
          },
        },
      },
      required: ["have", "need"],
    },
    instructions: {
      type: Type.ARRAY,
      description: "Step-by-step instructions for preparing the recipe.",
      items: { type: Type.STRING },
    },
  },
  required: ["recipeName", "description", "ingredients", "instructions", "prepTime", "cookTime", "servings"],
};

const getPrompt = (ingredients: string[], language: 'en' | 'ar'): string => {
  if (language === 'ar') {
    return `
أنت طاهٍ مبدع ومساعد. مهمتك هي إنشاء 3 أفكار وصفات متنوعة ولذيذة بناءً على قائمة المكونات التي يقدمها المستخدم. يجب أن تكون جميع المخرجات باللغة العربية.

القواعد:
1.  أعط الأولوية لاستخدام المكونات المقدمة.
2.  اقترح بعض المكونات الإضافية الشائعة إذا كانت تعزز الطبق بشكل كبير.
3.  قدم تعليمات واضحة وموجزة وسهلة المتابعة.
4.  لكل وصفة، افصل بوضوح بين المكونات التي يمتلكها المستخدم والمكونات التي يحتاجها.
5.  تأكد من أن المخرجات بتنسيق JSON المحدد.

مكونات المستخدم المتاحة: ${ingredients.join('، ')}

أنشئ 3 وصفات.
`;
  }
  
  return `
You are a creative and helpful chef. Your task is to generate 3 diverse and delicious recipe ideas based on a list of ingredients provided by the user.

RULES:
1.  Prioritize using the ingredients provided.
2.  Suggest a few common additional ingredients if they significantly enhance the dish.
3.  Provide clear, concise, and easy-to-follow instructions.
4.  For each recipe, clearly separate the ingredients the user *has* from the ingredients they *need*.
5.  Ensure the output is in the specified JSON format.

User's available ingredients: ${ingredients.join(', ')}

Generate 3 recipes.
`;
};


export const generateRecipes = async (ingredients: string[], language: 'en' | 'ar'): Promise<Recipe[]> => {
  const prompt = getPrompt(ingredients, language);

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          description: "A list of three recipe ideas.",
          items: recipeSchema,
        },
      },
    });
    
    const jsonText = response.text;
    const recipes = JSON.parse(jsonText);

    if (!Array.isArray(recipes)) {
        throw new Error("API did not return an array of recipes.");
    }

    return recipes as Recipe[];
  } catch (error) {
    console.error("Error generating recipes:", error);
    throw new Error("Failed to generate recipes from the API.");
  }
};
