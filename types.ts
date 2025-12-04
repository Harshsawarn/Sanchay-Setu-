export enum Language {
  ENGLISH = 'en',
  HINDI = 'hi',
  MAITHILI = 'mai',
  BHOJPURI = 'bho',
  MAGAHI = 'mag'
}

export enum ProfileType {
  GIG_WORKER = 'gig_worker',
  BIHAR_FAMILY = 'bihar_family',
  STUDENT = 'student',
  OTHER = 'other'
}

export interface UserProfile {
  name: string;
  nickname: string;
  phone: string;
  ageRange: string;
  state: string;
  district: string;
  profileType: ProfileType;
  incomeRange: string;
  mainExpenses: string[];
  language: Language;
  joinDate: string; // ISO string
  sanchayScore: number;
}

export interface Transaction {
  id: string;
  amount: number;
  type: 'income' | 'expense';
  category: string; // e.g., 'rent', 'food', 'fees', 'remittance'
  date: string; // ISO string
  description?: string;
}

export interface Goal {
  id: string;
  name: string;
  targetAmount: number;
  savedAmount: number;
  targetDate: string; // ISO string
  icon: string;
  presetType?: string; // To identify student/bihar specific goals
}

export interface Nudge {
  id: string;
  text: string;
  type: 'warning' | 'tip' | 'action';
  isDismissed: boolean;
}

export const BIHAR_DISTRICTS = [
  "Patna", "Gaya", "Muzaffarpur", "Bhagalpur", "Darbhanga", "Madhubani", "Purnia", "Begusarai", "Other"
];

// Mock preset categories
export const EXPENSE_CATEGORIES = [
  "Food/Ration", "Rent", "Travel", "Mobile Recharge", "Fees/Education", "Loan Repayment", "Medicine", "Festival", "Agriculture", "Other"
];