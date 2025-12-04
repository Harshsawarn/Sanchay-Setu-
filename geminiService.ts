
import { GoogleGenAI } from "@google/genai";
import { UserProfile, Transaction, Goal } from './types';

// Lazy initialize Gemini Client
let ai: GoogleGenAI | null = null;

const getAiClient = () => {
  if (ai) return ai;

  try {
    // Strictly obtain API key from process.env.API_KEY as required.
    // We add a safety check for 'process' to avoid crashes in some browser environments (Vite/white screen fix).
    let apiKey = '';
    
    if (typeof process !== 'undefined' && process.env && process.env.API_KEY) {
      apiKey = process.env.API_KEY;
    }

    if (apiKey) {
      ai = new GoogleGenAI({ apiKey });
    } else {
      console.warn("API_KEY not found in environment variables. running in offline/demo mode.");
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
  
  const client = getAiClient();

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
