import type { UserProfile, PortfolioPlan, PortfolioAsset } from '@shared/types';
import { v4 as uuidv4 } from 'uuid';
// A simple, deterministic rules engine to generate a portfolio plan.
export function generatePortfolioPlan(profile: UserProfile): PortfolioPlan {
  const assets: PortfolioAsset[] = [];
  let remainingAllocation = 100;
  // Rule 1: Base allocation based on risk tolerance (inferred from DNA)
  if (profile.financialDNA.incomeVolatility === 'High' || profile.financialDNA.debtComfortLevel === 'High') {
    assets.push({
      id: uuidv4(),
      name: 'Aggressive Growth ETF',
      category: 'Equity',
      allocation: 40,
      rationale: "Your profile suggests a higher tolerance for risk and volatility, so we've established a strong base in an aggressive growth fund to maximize long-term returns.",
    });
    remainingAllocation -= 40;
  } else {
    assets.push({
      id: uuidv4(),
      name: 'Balanced Index Fund',
      category: 'Equity',
      allocation: 50,
      rationale: "Your stable financial DNA provides a solid foundation. We've allocated a significant portion to a balanced fund for steady, diversified growth.",
    });
    remainingAllocation -= 50;
  }
  // Rule 2: Add assets based on investment preferences
  if (profile.financialDNA.investmentPreferences.includes('ESG')) {
    const allocation = Math.min(remainingAllocation, 20);
    assets.push({
      id: uuidv4(),
      name: 'Global ESG Leaders Fund',
      category: 'Thematic',
      allocation,
      rationale: "This fund invests in companies with strong Environmental, Social, and Governance practices, directly reflecting your stated preference for ESG investing.",
    });
    remainingAllocation -= allocation;
  }
  if (profile.financialDNA.investmentPreferences.includes('Tech Innovation')) {
    const allocation = Math.min(remainingAllocation, 20);
    assets.push({
      id: uuidv4(),
      name: 'Next-Gen Technology ETF',
      category: 'Thematic',
      allocation,
      rationale: "To align with your interest in 'Tech Innovation', this ETF provides exposure to cutting-edge companies in fields like AI, robotics, and biotech.",
    });
    remainingAllocation -= allocation;
  }
  if (profile.financialDNA.investmentPreferences.includes('Crypto')) {
    const allocation = Math.min(remainingAllocation, 5);
     assets.push({
      id: uuidv4(),
      name: 'Digital Assets Fund',
      category: 'Alternative',
      allocation,
      rationale: "A small, strategic allocation to digital assets aligns with your interest in cryptocurrency while managing overall portfolio risk.",
    });
    remainingAllocation -= allocation;
  }
  // Rule 3: Fill remaining with a stable asset
  if (remainingAllocation > 0) {
    assets.push({
      id: uuidv4(),
      name: 'Short-Term Government Bonds',
      category: 'Fixed Income',
      allocation: remainingAllocation,
      rationale: 'To ensure full investment and provide stability, the remainder of your portfolio is allocated to low-risk government bonds.',
    });
  }
  // Simple goal mapping: map all assets to all goals
  const goalMappings: Record<string, string[]> = {};
  const assetIds = assets.map(a => a.id);
  for (const goal of profile.goals) {
    goalMappings[goal.id] = assetIds;
  }
  return { assets, goalMappings };
}