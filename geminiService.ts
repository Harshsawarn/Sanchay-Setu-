
import { GoogleGenAI } from "@google/genai";
import { UserProfile, Transaction, Goal } from './types';

// Lazy initialize Gemini Client
let ai: GoogleGenAI | null = null;

const getAiClient = () => {
  if (!ai) {
    try {
      const apiKey = process.env.API_KEY;
      if (apiKey) {
        ai = new GoogleGenAI({ apiKey });
      }
    } catch (e) {
      console.warn("Failed to initialize Gemini Client (Missing API Key or Environment)");
    }
  }
  return ai;
};

/**
 * Generates a personalized financial tip based on user data.
 */
export const generateFinancialTip = async (
  profile: UserProfile,
  transactions: Transaction[],
  goals: Goal[]
): Promise<string> => {
  
  const client = getAiClient();

  if (!client) {
    console.warn("API Key missing, returning static tip");
    return "Ensure you save at least 10% of your income for emergencies. (AI Unavailable)";
  }

  try {
    const recentTransactions = transactions.slice(-10); // Last 10
    
    const context = `
      User Profile: ${profile.profileType}, Age: ${profile.ageRange}, Location: ${profile.state}.
      Recent Transactions: ${JSON.stringify(recentTransactions)}.
      Active Goals: ${JSON.stringify(goals)}.
      Language Preference: ${profile.language} (But reply in Hinglish or English as requested).
    `;

    const prompt = `
      You are Sanchay Setu, a friendly financial coach for an Indian user.
      Based on the user's recent activity, give ONE short, friendly, and actionable financial tip (max 20 words).
      Tone: Encouraging, non-judgmental. 
      Language: ${profile.language === 'en' ? 'English' : 'Hinglish (Hindi + English mix)'}.
      Focus on simple habits.
    `;

    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Context: ${context}\n\nTask: ${prompt}`,
    });

    return response.text.trim();
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Saving regularly helps build a secure future. Keep tracking!";
  }
};
