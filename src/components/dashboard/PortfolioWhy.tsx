import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BrainCircuit } from 'lucide-react';
import type { PortfolioPlan } from '@shared/types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
interface PortfolioWhyProps {
  plan: PortfolioPlan;
}
const COLORS = ['#14b8a6', '#0d9488', '#0f766e', '#115e59', '#134e4a'];
export function PortfolioWhy({ plan }: PortfolioWhyProps) {
  const chartData = plan.assets.map(asset => ({
    name: asset.name,
    value: asset.allocation,
  }));
  return (
    <Card className="lg:col-span-3">
      <CardHeader>
        <CardTitle className="flex items-center">
          <BrainCircuit className="mr-2 h-5 w-5 text-teal-500" />
          The "Why" Behind Your "What"
        </CardTitle>
        <CardDescription>
          Your portfolio allocation and the rationale behind each investment.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        <div className="h-64 w-full md:col-span-1">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                stroke="none"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => `${value}%`} />
              <Legend
                layout="vertical"
                align="right"
                verticalAlign="middle"
                iconSize={8}
                wrapperStyle={{ fontSize: '12px', lineHeight: '20px' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="md:col-span-2">
          <Accordion type="single" collapsible className="w-full">
            {plan.assets.map((asset, index) => (
              <AccordionItem value={`item-${index}`} key={asset.id}>
                <AccordionTrigger className="font-semibold text-left">
                  {`${asset.name} (${asset.allocation}%)`}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {asset.rationale}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </CardContent>
    </Card>
  );
}