import { Hono } from "hono";
import type { Env } from './core-utils';
import { ProfileEntity } from "./entities";
import { ok, bad, notFound } from './core-utils';
import type { UserProfile, ProfileState, ExternalAccount, FinancialSummary } from "@shared/types";
import { generatePortfolioPlan } from "./portfolio-engine";
const calculateFinancialSummary = (accounts: ExternalAccount[]): FinancialSummary => {
  let assets = 0;
  let liabilities = 0;
  for (const account of accounts) {
    if (account.accountType === 'Loan') {
      liabilities += account.balance;
    } else {
      assets += account.balance;
    }
  }
  return { assets, liabilities, netWorth: assets - liabilities };
};
export function userRoutes(app: Hono<{ Bindings: Env }>) {
  // Create a new user profile and generate a plan
  app.post('/api/profile', async (c) => {
    const profile = (await c.req.json()) as UserProfile;
    if (!profile || !profile.userId) {
      return bad(c, 'User profile and userId are required.');
    }
    try {
      // Generate the personalized plan
      const plan = generatePortfolioPlan(profile);
      const financialSummary = calculateFinancialSummary(profile.externalAccounts || []);
      const profileState: ProfileState = {
        id: profile.userId,
        profile: { ...profile, externalAccounts: profile.externalAccounts || [] },
        plan,
        financialSummary,
      };
      // Persist the profile and plan in the Durable Object
      await ProfileEntity.create(c.env, profileState);
      return ok(c, profileState);
    } catch (error) {
      console.error('Failed to create profile:', error);
      return bad(c, 'Failed to process profile.');
    }
  });
  // Retrieve a user's financial plan and profile
  app.get('/api/plan/:userId', async (c) => {
    const userId = c.req.param('userId');
    if (!userId) {
      return bad(c, 'userId is required.');
    }
    try {
      const profileInstance = new ProfileEntity(c.env, userId);
      if (!(await profileInstance.exists())) {
        return notFound(c, 'Profile not found.');
      }
      const profileState = await profileInstance.getState();
      return ok(c, profileState);
    } catch (error) {
      console.error(`Failed to retrieve plan for userId ${userId}:`, error);
      return bad(c, 'Failed to retrieve financial plan.');
    }
  });
  // Add a mock external account
  app.post('/api/accounts/:userId', async (c) => {
    const userId = c.req.param('userId');
    const account = (await c.req.json()) as Omit<ExternalAccount, 'id'>;
    if (!userId || !account) {
      return bad(c, 'userId and account data are required.');
    }
    try {
      const profileInstance = new ProfileEntity(c.env, userId);
      if (!(await profileInstance.exists())) {
        return notFound(c, 'Profile not found.');
      }
      const updatedProfileState = await profileInstance.mutate(currentState => {
        const newAccount: ExternalAccount = { ...account, id: crypto.randomUUID() };
        const updatedAccounts = [...currentState.profile.externalAccounts, newAccount];
        const updatedProfile = { ...currentState.profile, externalAccounts: updatedAccounts };
        const updatedSummary = calculateFinancialSummary(updatedAccounts);
        return {
          ...currentState,
          profile: updatedProfile,
          financialSummary: updatedSummary,
        };
      });
      return ok(c, updatedProfileState);
    } catch (error) {
      console.error(`Failed to add account for userId ${userId}:`, error);
      return bad(c, 'Failed to add account.');
    }
  });
}