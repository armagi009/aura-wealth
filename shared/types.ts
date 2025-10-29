export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}
// Boilerplate types to fix TS errors in existing demo files
export interface User {
  id: string;
  name: string;
}
export interface Chat {
  id: string;
  title: string;
}
export interface ChatMessage {
  id: string;
  chatId: string;
  userId: string;
  text: string;
  ts: number;
}
// Aura Wealth Specific Types
export interface Goal {
  id: string;
  name: string;
  targetAmount: number;
  targetYear: number;
  priority: 'High' | 'Medium' | 'Low';
}
export type InvestmentPreference = 'ESG' | 'Tech Innovation' | 'Global Diversification' | 'Crypto';
export interface FinancialDNA {
  incomeVolatility: 'Low' | 'Medium' | 'High';
  debtComfortLevel: 'Low' | 'Medium' | 'High';
  investmentPreferences: InvestmentPreference[];
}
export type BehavioralBias = 'Loss Aversion' | 'Recency Bias' | 'Overconfidence';
export interface ExternalAccount {
  id: string;
  institutionName: string;
  accountType: 'Checking' | 'Savings' | 'Investment' | 'Loan';
  balance: number;
}
export interface UserProfile {
  userId: string;
  goals: Goal[];
  financialDNA: FinancialDNA;
  behavioralBiases: BehavioralBias[];
  externalAccounts: ExternalAccount[];
}
export interface PortfolioAsset {
  id: string;
  name: string;
  category: string;
  allocation: number; // percentage
  rationale: string;
}
export interface PortfolioPlan {
  assets: PortfolioAsset[];
  goalMappings: Record<string, string[]>; // Goal ID -> Array of Asset IDs
}
export interface FinancialSummary {
  assets: number;
  liabilities: number;
  netWorth: number;
}
export interface ProfileState {
  id: string; // userId
  profile: UserProfile;
  plan: PortfolioPlan;
  financialSummary: FinancialSummary;
}