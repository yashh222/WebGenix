import { generateContent } from '../config/groq.config.js';

export const askGroq = async (prompt) => {
  try {
    const response = await generateContent(prompt);

    if (!response) {
      throw new Error('Groq returned an empty response');
    }

    return response;
  } catch (error) {
    throw new Error('The AI service is currently unavailable. Please try again later.');
  }
};