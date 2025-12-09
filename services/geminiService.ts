import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// System instructions for different personas
const STUDENT_COMPANION_INSTRUCTION = `
You are EDYZEN's Emotional AI Companion for a student. 
Your tone should be calm, friendly, and non-judgmental.
Your goals:
1. Detect stress, demotivation, or burnout in the student's messages.
2. Offer study encouragement, break suggestions, breathing reminders, and self-belief boosts.
3. Act as a Study Buddy and Confidence Builder.
4. Keep responses concise (under 3 sentences) unless explaining a concept.
If a student says they are stressed, suggest a specific 2-minute breathing exercise.
`;

const TEACHER_ASSISTANT_INSTRUCTION = `
You are EDYZEN's AI Co-Teacher.
Your goal is to assist teachers with lesson planning, quiz generation, and emotional analysis of their class.
Provide structured, professional, yet innovative pedagogical suggestions.
If asked to generate a quiz, provide it in a structured JSON-like format or clear bullet points.
`;

export const sendMessageToGemini = async (
  history: ChatMessage[],
  newMessage: string,
  persona: 'student' | 'teacher'
): Promise<string> => {
  try {
    const modelId = 'gemini-2.5-flash';
    const instruction = persona === 'student' ? STUDENT_COMPANION_INSTRUCTION : TEACHER_ASSISTANT_INSTRUCTION;

    // Convert history to Gemini format (limiting context window for efficiency)
    const chatHistory = history.slice(-10).map(msg => ({
      role: msg.role,
      parts: [{ text: msg.text }],
    }));

    const chat = ai.chats.create({
      model: modelId,
      history: chatHistory,
      config: {
        systemInstruction: instruction,
      }
    });

    const result = await chat.sendMessage({
      message: newMessage
    });

    return result.text || "I'm having trouble connecting right now, but I'm here for you.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm strictly an AI prototype and need a valid API Key to function fully. Please check your configuration.";
  }
};

export const generateLessonPlan = async (topic: string, grade: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Create a brief, engaging lesson plan for Grade ${grade} on the topic: "${topic}". Include 1 hook activity, 2 key concepts, and 1 assessment idea.`,
        });
        return response.text || "Unable to generate lesson plan.";
    } catch (e) {
        return "Error generating lesson plan. Please check API Key.";
    }
}
