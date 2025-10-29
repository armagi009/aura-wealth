import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import type { UserProfile, Goal, FinancialDNA, BehavioralBias, PortfolioPlan } from '@shared/types';
import { v4 as uuidv4 } from 'uuid';
import { api } from '@/lib/api-client';
type OnboardingState = {
  profile: Omit<UserProfile, 'userId'>;
  userId: string | null;
  currentStep: number;
  totalSteps: number;
};
type OnboardingActions = {
  setUserId: (userId: string) => void;
  setGoals: (goals: Goal[]) => void;
  addGoal: () => void;
  updateGoal: (id: string, field: keyof Goal, value: any) => void;
  removeGoal: (id: string) => void;
  setFinancialDNA: (dna: Partial<FinancialDNA>) => void;
  setBehavioralBiases: (biases: BehavioralBias[]) => void;
  nextStep: () => void;
  prevStep: () => void;
  goToStep: (step: number) => void;
  submitProfile: () => Promise<PortfolioPlan>;
  reset: () => void;
};
const initialState: Omit<UserProfile, 'userId'> = {
  goals: [
    { id: uuidv4(), name: 'Vacation Home', targetAmount: 500000, targetYear: 2032, priority: 'High' },
  ],
  financialDNA: {
    incomeVolatility: 'Low',
    debtComfortLevel: 'Medium',
    investmentPreferences: [],
  },
  behavioralBiases: [],
  externalAccounts: [],
};
export const useOnboardingStore = create<OnboardingState & OnboardingActions>()(
  immer((set, get) => ({
    profile: initialState,
    userId: null,
    currentStep: 0,
    totalSteps: 3,
    setUserId: (userId) => set({ userId }),
    setGoals: (goals) => set((state) => { state.profile.goals = goals; }),
    addGoal: () => set((state) => {
      state.profile.goals.push({ id: uuidv4(), name: '', targetAmount: 10000, targetYear: new Date().getFullYear() + 5, priority: 'Medium' });
    }),
    updateGoal: (id, field, value) => set((state) => {
      const goal = state.profile.goals.find(g => g.id === id);
      if (goal) {
        goal[field] = value;
      }
    }),
    removeGoal: (id) => set((state) => {
      state.profile.goals = state.profile.goals.filter(g => g.id !== id);
    }),
    setFinancialDNA: (dna) => set((state) => {
      state.profile.financialDNA = { ...state.profile.financialDNA, ...dna };
    }),
    setBehavioralBiases: (biases) => set((state) => {
      state.profile.behavioralBiases = biases;
    }),
    nextStep: () => set((state) => {
      if (state.currentStep < state.totalSteps - 1) {
        state.currentStep += 1;
      }
    }),
    prevStep: () => set((state) => {
      if (state.currentStep > 0) {
        state.currentStep -= 1;
      }
    }),
    goToStep: (step) => set((state) => {
      if (step >= 0 && step < state.totalSteps) {
        state.currentStep = step;
      }
    }),
    submitProfile: async () => {
      const { userId, profile } = get();
      if (!userId) throw new Error("User ID not set. Cannot submit profile.");
      const fullProfile: UserProfile = { ...profile, userId };
      const plan = await api<PortfolioPlan>('/api/profile', {
        method: 'POST',
        body: JSON.stringify(fullProfile),
      });
      return plan;
    },
    reset: () => set((state) => {
      state.profile = initialState;
      state.currentStep = 0;
      state.userId = null;
    }),
  }))
);