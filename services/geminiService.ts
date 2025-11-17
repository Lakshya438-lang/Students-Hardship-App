
import { GoogleGenAI, Type } from "@google/genai";
import type { StudyScheduleItem } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY is not set. AI features will not work.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const generateStudySchedule = async (
    subjects: string, 
    weakTopics: string, 
    examDate: string, 
    studyHours: string
): Promise<StudyScheduleItem[]> => {
    try {
        const prompt = `
            Create a detailed, 7-day study schedule for a student with the following details:
            - Subjects: ${subjects}
            - Weak Topics to focus on: ${weakTopics}
            - Upcoming Exam Date: ${examDate}
            - Daily available study hours: ${studyHours}

            Structure the output as a JSON array. Each object in the array should represent a study block and have the following properties: "day" (e.g., "Monday"), "timeSlot" (e.g., "5:00 PM - 6:30 PM"), "subject", "topic", and "notes" (suggest a specific task like 'Solve 10 problems' or 'Review chapter 5'). Ensure the schedule is balanced and includes short breaks.
        `;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            day: { type: Type.STRING },
                            timeSlot: { type: Type.STRING },
                            subject: { type: Type.STRING },
                            topic: { type: Type.STRING },
                            notes: { type: Type.STRING },
                        },
                        required: ["day", "timeSlot", "subject", "topic", "notes"],
                    },
                },
            },
        });

        const jsonText = response.text.trim();
        return JSON.parse(jsonText);

    } catch (error) {
        console.error("Error generating study schedule:", error);
        throw new Error("Failed to generate schedule. The AI might be busy, please try again.");
    }
};

export const getMotivationalQuote = async (): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: 'Give me a short, powerful, and inspiring quote for a student who is feeling overwhelmed. Make it feel fresh and modern.',
        });
        return response.text;
    } catch (error) {
        console.error("Error fetching motivational quote:", error);
        return "You've got this! Every small step is progress. Keep going.";
    }
};
