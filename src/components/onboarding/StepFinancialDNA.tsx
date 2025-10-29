import { useOnboardingStore } from '@/store/onboarding-store';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { motion } from 'framer-motion';
import type { FinancialDNA, InvestmentPreference } from '@shared/types';
const preferences: { id: InvestmentPreference; label: string }[] = [
  { id: 'ESG', label: 'Environmental, Social, and Governance (ESG)' },
  { id: 'Tech Innovation', label: 'Cutting-Edge Technology & Innovation' },
  { id: 'Global Diversification', label: 'Broad Global Market Exposure' },
  { id: 'Crypto', label: 'Cryptocurrency & Digital Assets' },
];
export function StepFinancialDNA() {
  const dna = useOnboardingStore(s => s.profile.financialDNA);
  const setFinancialDNA = useOnboardingStore(s => s.setFinancialDNA);
  const handlePreferenceChange = (id: InvestmentPreference, checked: boolean) => {
    const currentPrefs = dna.investmentPreferences;
    const newPrefs = checked
      ? [...currentPrefs, id]
      : currentPrefs.filter(p => p !== id);
    setFinancialDNA({ investmentPreferences: newPrefs });
  };
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-2xl mx-auto"
    >
      <h2 className="text-3xl font-bold text-center mb-2 font-display">Map Your Financial DNA</h2>
      <p className="text-center text-muted-foreground mb-8">Help us understand your financial personality and what matters most to you.</p>
      <div className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Income Volatility</CardTitle>
            <CardDescription>How stable is your primary source of income?</CardDescription>
          </CardHeader>
          <CardContent>
            <RadioGroup
              value={dna.incomeVolatility}
              onValueChange={(value: FinancialDNA['incomeVolatility']) => setFinancialDNA({ incomeVolatility: value })}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4"
            >
              {['Low', 'Medium', 'High'].map(level => (
                <Label key={level} className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground [&:has([data-state=checked])]:border-primary">
                  <RadioGroupItem value={level} className="sr-only" />
                  <span>{level}</span>
                  <span className="text-xs text-muted-foreground mt-1 text-center">
                    {level === 'Low' && 'Very stable (e.g., salary)'}
                    {level === 'Medium' && 'Some fluctuations (e.g., freelance)'}
                    {level === 'High' && 'Highly variable (e.g., commission)'}
                  </span>
                </Label>
              ))}
            </RadioGroup>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Investment Values</CardTitle>
            <CardDescription>What areas are you passionate about supporting? (Select all that apply)</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {preferences.map(item => (
              <div key={item.id} className="flex items-center space-x-3 rounded-md border p-4 transition-colors hover:bg-accent">
                <Checkbox
                  id={item.id}
                  checked={dna.investmentPreferences.includes(item.id)}
                  onCheckedChange={(checked) => handlePreferenceChange(item.id, !!checked)}
                />
                <Label htmlFor={item.id} className="font-medium cursor-pointer flex-1">{item.label}</Label>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
}