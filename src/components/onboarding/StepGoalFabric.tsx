import { useOnboardingStore } from '@/store/onboarding-store';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Trash2, PlusCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { Goal } from '@shared/types';
export function StepGoalFabric() {
  const goals = useOnboardingStore(s => s.profile.goals);
  const addGoal = useOnboardingStore(s => s.addGoal);
  const updateGoal = useOnboardingStore(s => s.updateGoal);
  const removeGoal = useOnboardingStore(s => s.removeGoal);
  const currentYear = new Date().getFullYear();
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-4xl mx-auto"
    >
      <h2 className="text-3xl font-bold text-center mb-2 font-display">Weave Your Goal Fabric</h2>
      <p className="text-center text-muted-foreground mb-8">Define the life you want to build. Add, customize, and prioritize your most important goals.</p>
      <div className="space-y-4">
        <AnimatePresence>
          {goals.map((goal, index) => (
            <motion.div
              key={goal.id}
              layout
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-lg font-medium">Goal #{index + 1}</CardTitle>
                  <Button variant="ghost" size="icon" onClick={() => removeGoal(goal.id)} className="text-muted-foreground hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor={`goal-name-${goal.id}`}>Goal Name</Label>
                      <Input id={`goal-name-${goal.id}`} placeholder="e.g., Buy a vacation home" value={goal.name} onChange={(e) => updateGoal(goal.id, 'name', e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor={`goal-priority-${goal.id}`}>Priority</Label>
                      <Select value={goal.priority} onValueChange={(value: Goal['priority']) => updateGoal(goal.id, 'priority', value)}>
                        <SelectTrigger id={`goal-priority-${goal.id}`}>
                          <SelectValue placeholder="Select priority" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="High">High</SelectItem>
                          <SelectItem value="Medium">Medium</SelectItem>
                          <SelectItem value="Low">Low</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <div className="flex justify-between">
                        <Label>Target Amount</Label>
                        <span className="font-semibold text-teal-600">${goal.targetAmount.toLocaleString()}</span>
                      </div>
                      <Slider
                        value={[goal.targetAmount]}
                        onValueChange={([value]) => updateGoal(goal.id, 'targetAmount', value)}
                        min={1000}
                        max={2000000}
                        step={1000}
                      />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <div className="flex justify-between">
                        <Label>Target Year</Label>
                        <span className="font-semibold text-teal-600">{goal.targetYear}</span>
                      </div>
                      <Slider
                        value={[goal.targetYear]}
                        onValueChange={([value]) => updateGoal(goal.id, 'targetYear', value)}
                        min={currentYear + 1}
                        max={currentYear + 40}
                        step={1}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <div className="mt-6 flex justify-center">
        <Button variant="outline" onClick={addGoal} className="border-dashed">
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Another Goal
        </Button>
      </div>
    </motion.div>
  );
}