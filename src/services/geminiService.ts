
import { GoogleGenAI, Type } from "@google/genai";
import { NewTask, Priority } from '../types';

// This type is a subset of the main Task type, suitable for Gemini's output
type SuggestedTask = Omit<NewTask, 'dueDate'>;

export const getTaskSuggestions = async (goal: string): Promise<SuggestedTask[]> => {
  try {
    // FIX: Per coding guidelines, the API key must be obtained exclusively from process.env.API_KEY.
    if (!process.env.API_KEY) {
      throw new Error("API_KEY environment variable not set");
    }
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Based on the following goal, generate a list of actionable tasks to help achieve it.
      Goal: "${goal}"
      Provide the tasks in a JSON array format. Each task should be an object with a 'title', a 'description', and a 'priority' ('High', 'Medium', or 'Low').`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: {
                type: Type.STRING,
                description: "The title of the task.",
              },
              description: {
                type: Type.STRING,
                description: "A brief description of the task.",
              },
              priority: {
                type: Type.STRING,
                enum: [Priority.High, Priority.Medium, Priority.Low],
                description: "The priority of the task.",
              },
            },
            required: ["title", "description", "priority"],
          },
        },
      },
    });

    const jsonText = response.text.trim();
    const suggestions: SuggestedTask[] = JSON.parse(jsonText);
    return suggestions;
  } catch (error) {
    console.error("Error fetching task suggestions:", error);
    // Return an empty array or throw the error to be handled by the caller
    return [];
  }
};
