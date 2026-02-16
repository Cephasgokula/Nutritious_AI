import { GoogleGenAI, Type } from "@google/genai";
import { GeneratedPlan, UserProfile } from '../types';

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found in environment variables");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateMealPlan = async (profile: UserProfile): Promise<GeneratedPlan> => {
  const ai = getClient();
  
  const systemInstruction = `
    You are an expert nutritionist and chef. 
    Your goal is to create a highly personalized 7-day meal plan based on the user's data.
    You must calculate their TDEE using the Mifflin-St Jeor equation and adjust for their goal.
    
    TDEE Formulas (use these internally):
    Men: (10 × weight in kg) + (6.25 × height in cm) - (5 × age in years) + 5
    Women: (10 × weight in kg) + (6.25 × height in cm) - (5 × age in years) - 161
    Activity Multipliers: Sedentary: 1.2, Light: 1.375, Moderate: 1.55, Active: 1.725, Very Active: 1.9
    
    Goal Adjustments: 
    Lose Weight: -500 kcal
    Gain Muscle: +250-500 kcal
    Maintain: 0
    
    Return the response as a valid JSON object strictly adhering to the requested schema.
  `;

  const prompt = `
    Create a 7-day meal plan for:
    Age: ${profile.age}
    Weight: ${profile.weight} kg
    Height: ${profile.height} cm
    Gender: ${profile.gender}
    Activity: ${profile.activityLevel}
    Goal: ${profile.goal}
    Budget: ${profile.budget}
    Location: ${profile.location} (Suggest locally relevant foods if applicable)
    Diet Type: ${profile.dietType}
    Allergies: ${profile.allergies || "None"}
    Dislikes: ${profile.dislikes || "None"}

    Output strictly in JSON format.
  `;

  // Define schema for structured output
  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      tdee: { type: Type.NUMBER, description: "Calculated Total Daily Energy Expenditure" },
      targetCalories: { type: Type.NUMBER, description: "Target daily calories adjusted for goal" },
      summary: { type: Type.STRING, description: "A detailed paragraph explaining why this plan works for the user" },
      days: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            day: { type: Type.INTEGER },
            dayName: { type: Type.STRING },
            dailyTotals: {
              type: Type.OBJECT,
              properties: {
                protein: { type: Type.NUMBER },
                carbs: { type: Type.NUMBER },
                fats: { type: Type.NUMBER },
                calories: { type: Type.NUMBER },
              },
              required: ["protein", "carbs", "fats", "calories"]
            },
            meals: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  type: { type: Type.STRING, enum: ['Breakfast', 'Lunch', 'Dinner', 'Snack'] },
                  name: { type: Type.STRING },
                  description: { type: Type.STRING },
                  portion: { type: Type.STRING },
                  ingredients: { type: Type.ARRAY, items: { type: Type.STRING } },
                  macros: {
                    type: Type.OBJECT,
                    properties: {
                      protein: { type: Type.NUMBER },
                      carbs: { type: Type.NUMBER },
                      fats: { type: Type.NUMBER },
                      calories: { type: Type.NUMBER },
                    },
                    required: ["protein", "carbs", "fats", "calories"]
                  }
                },
                required: ["type", "name", "description", "portion", "ingredients", "macros"]
              }
            }
          },
          required: ["day", "dayName", "dailyTotals", "meals"]
        }
      },
      shoppingList: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            category: { type: Type.STRING },
            items: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["category", "items"]
        }
      }
    },
    required: ["tdee", "targetCalories", "summary", "days", "shoppingList"]
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as GeneratedPlan;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate meal plan. Please try again.");
  }
};