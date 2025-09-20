
import { GoogleGenAI, Type } from "@google/genai";
import type { EvaluationResult } from '../types';

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      resolve(result.split(',')[1]); // remove prefix "data:image/jpeg;base64,"
    };
    reader.onerror = error => reject(error);
  });
};

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    totalScore: { type: Type.NUMBER, description: "Total score out of 100" },
    subjectScores: {
      type: Type.ARRAY,
      description: "Array of scores for 5 subjects",
      items: {
        type: Type.OBJECT,
        properties: {
          subject: { type: Type.STRING, description: "Name of the subject and question range" },
          score: { type: Type.NUMBER, description: "Score for the subject out of 20" },
        },
        required: ["subject", "score"]
      }
    },
    detailedResults: {
      type: Type.ARRAY,
      description: "Detailed results for each of the 100 questions",
      items: {
        type: Type.OBJECT,
        properties: {
          questionNumber: { type: Type.INTEGER },
          studentAnswer: { type: Type.STRING, description: "A, B, C, D, or Unanswered" },
          correctAnswer: { type: Type.STRING },
          isCorrect: { type: Type.BOOLEAN },
        },
        required: ["questionNumber", "studentAnswer", "correctAnswer", "isCorrect"]
      }
    },
  },
  required: ["totalScore", "subjectScores", "detailedResults"]
};

export const evaluateOmrSheet = async (imageFile: File, answerKey: string): Promise<EvaluationResult> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set.");
  }
  
  const base64Image = await fileToBase64(imageFile);
  
  const imagePart = {
    inlineData: {
      mimeType: imageFile.type,
      data: base64Image,
    },
  };
  
  const prompt = `
You are an expert Automated OMR Evaluation & Scoring System. Your task is to analyze the provided OMR sheet image and score it based on the given answer key.

**Instructions:**
1. Analyze the OMR sheet image to identify the bubbles marked by the student for each of the 100 questions. If a question has no mark or multiple marks, consider it 'Unanswered'.
2. The provided answer key is a string of 100 characters. The character at each position corresponds to the correct answer for that question number.
3. Compare the student's marked answers with the provided answer key.
4. Calculate the total score out of 100 (1 point per correct answer).
5. Calculate per-subject scores. There are 5 subjects, each with 20 questions (1-20, 21-40, 41-60, 61-80, 81-100).
6. Return a single, valid JSON object that adheres exactly to the provided schema. Do not include any other text, explanations, or markdown formatting.

**Answer Key:**
${answerKey}
  `;

  const textPart = { text: prompt };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts: [imagePart, textPart] },
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      }
    });

    const jsonText = response.text.trim();
    // Gemini with responseSchema should return valid JSON, but we parse defensively.
    const parsedResult = JSON.parse(jsonText);
    return parsedResult as EvaluationResult;
    
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to evaluate OMR sheet. The AI model could not process the request.");
  }
};
