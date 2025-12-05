
import { GoogleGenAI } from "@google/genai";
import { UserProfile, Transaction, Goal } from './types';

// Lazy initialize Gemini Client
let ai: GoogleGenAI | null = null;

const getApiKey = (): string => {
  // 1. Try Vite (import.meta.env) - This is standard for Vite apps
  try {
    // @ts-ignore
    if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_KEY) {
      // @ts-ignore
      return import.meta.env.VITE_API_KEY;
    }
  } catch (e) {
    // Ignore error if import.meta is not supported
  }

  // 2. Try Process (Create React App / Node)
  try {
    if (typeof process !== 'undefined' && process.env) {
      // React App standard
      if (process.env.REACT_APP_API_KEY) return process.env.REACT_APP_API_KEY;
      // Vercel System Env or Generic
      if (process.env.API_KEY) return process.env.API_KEY;
    }
  } catch (e) {
    // Ignore ReferenceError if process is not defined
  }

  return '';
};

const getAiClient = () => {
  if (ai) return ai;

  try {
    const apiKey = getApiKey();

    if (apiKey) {
      ai = new GoogleGenAI({ apiKey });
    } else {
      console.warn("API Key not found. App will run in Demo Mode.");
    }
  } catch (error) {
    console.error("Failed to initialize Gemini Client:", error);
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
  
  let client;
  try {
     client = getAiClient();
  } catch (e) {
    console.error("Error getting AI client", e);
  }

  // --- DEMO MODE (Fallback if no API Key or Init Failed) ---
  if (!client) {
    console.log("Gemini Client not available. Returning demo tip.");
    
    // Simulate network delay for effect
    await new Promise(resolve => setTimeout(resolve, 1500));

    const tips = [
      "💡 Tip: Based on your recent spending, try to set aside ₹50 daily. Small drops make an ocean!",
      "🚀 Insight: Your expense on 'Food' is higher this week. Cooking at home could save you ₹200.",
      "🌟 Great job! You are on track with your Savings Goal. Keep this momentum going.",
      "⚠️ Reminder: Emergency funds are crucial. Try to save 10% of your income first before spending."
    ];
    
    // Return a random tip
    return tips[Math.floor(Math.random() * tips.length)];
  }

  try {
    const recentTransactions = transactions.slice(-10); // Last 10
    
    const context = `
      User Profile: ${profile.profileType}, Age: ${profile.ageRange}, Location: ${profile.state}.
      Recent Transactions: ${JSON.stringify(recentTransactions)}.
      Active Goals: ${JSON.stringify(goals)}.
      Language Preference: ${profile.language} (Reply in Hinglish or English).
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
