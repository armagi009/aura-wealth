import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowUpRight, ArrowDownRight, Scale } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import type { FinancialSummary } from '@shared/types';
interface NetWorthSummaryProps {
  summary: FinancialSummary;
}
const COLORS = ['#14b8a6', '#f43f5e']; // Teal for Assets, Red for Liabilities
export function NetWorthSummary({ summary }: NetWorthSummaryProps) {
  const { assets, liabilities, netWorth } = summary;
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };
  const chartData = [
    { name: 'Assets', value: assets },
    { name: 'Liabilities', value: liabilities },
  ];

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle>Net Worth Summary</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col flex-grow justify-between h-full pb-6">
        <div className="relative h-40 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={70}
                fill="#8884d8"
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => formatCurrency(value)} />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xs text-muted-foreground">Net Worth</span>
            <span className="text-2xl font-bold text-gray-800">{formatCurrency(netWorth)}</span>
          </div>
        </div>
        <div className="space-y-4 mt-6">
          <div className="flex justify-between items-baseline">
            <span className="text-sm text-muted-foreground flex items-center"><span className="w-2 h-2 rounded-full bg-teal-500 mr-2"></span>Total Assets</span>
            <span className="font-semibold flex items-center text-green-600">
              <ArrowUpRight className="h-4 w-4 mr-1" /> {formatCurrency(assets)}
            </span>
          </div>
          <div className="flex justify-between items-baseline">
            <span className="text-sm text-muted-foreground flex items-center"><span className="w-2 h-2 rounded-full bg-red-500 mr-2"></span>Total Liabilities</span>
            <span className="font-semibold flex items-center text-red-600">
              <ArrowDownRight className="h-4 w-4 mr-1" /> {formatCurrency(liabilities)}
            </span>
          </div>
        </div>

      </CardContent>
    </Card>
  );
}