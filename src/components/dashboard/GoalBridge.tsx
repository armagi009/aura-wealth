import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Target } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Goal } from '@shared/types';
import type { PortfolioPlan } from '@shared/types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, CartesianGrid } from 'recharts';
interface GoalBridgeProps {
  goals: Goal[];
  plan: PortfolioPlan;
}
export function GoalBridge({ goals, plan }: GoalBridgeProps) {
  const currentYear = new Date().getFullYear();
  // Mocked progress for UI purposes, as real funding data isn't available yet.
  const getMockProgress = (goal: Goal) => {
    return (goal.name.length * 5 + goal.targetYear % 10 * 3) % 80 + 10;
  };
  const chartData = goals.map(goal => {
    const progress = getMockProgress(goal);
    const yearsToGo = goal.targetYear - currentYear;
    const yearsElapsed = Math.round((yearsToGo * progress) / (100 - progress)); // A bit of reverse engineering to make it look plausible
    return {
      name: goal.name,
      'Years to Goal': yearsToGo > 0 ? yearsToGo : 0,
      'Progress (Years)': yearsElapsed > 0 ? yearsElapsed : 0,
    };
  });
  return (
    <Card className="lg:col-span-2 h-full flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Target className="mr-2 h-5 w-5 text-teal-500" />
          The Goal Bridge
        </CardTitle>
        <CardDescription>
          Your journey to each goal, visualized over time. (Progress shown is illustrative)
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <motion.div
          className="h-72 w-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              layout="vertical"
              data={chartData}
              margin={{ top: 5, right: 20, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" unit="yrs" />
              <YAxis dataKey="name" type="category" width={80} tick={{ fontSize: 12 }} />
              <Tooltip
                formatter={(value, name) => [`${value} years`, name]}
                cursor={{ fill: 'rgba(20, 184, 166, 0.1)' }}
              />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Bar dataKey="Progress (Years)" stackId="a" fill="#0d9488" name="Progress" />
              <Bar dataKey="Years to Goal" stackId="a" fill="#99f6e4" name="Remaining" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </CardContent>
    </Card>
  );
}