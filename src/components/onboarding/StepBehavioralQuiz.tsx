import { useState, useEffect } from 'react';
import { useOnboardingStore } from '@/store/onboarding-store';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';
import type { BehavioralBias } from '@shared/types';
const questions = [
  {
    question: "The market drops 20% in a week. Your portfolio is down significantly. What's your first instinct?",
    answers: [
      { text: "Sell everything to prevent further losses.", bias: 'Loss Aversion' },
      { text: "Do nothing, stick to the long-term plan.", bias: null },
      { text: "Buy more, seeing it as a discount opportunity.", bias: 'Overconfidence' },
    ],
  },
  {
    question: "A specific tech stock has soared 300% in the last year. What are you most likely to think?",
    answers: [
      { text: "It's just getting started, I need to get in now!", bias: 'Recency Bias' },
      { text: "I'll research its fundamentals to see if the valuation is justified.", bias: null },
      { text: "It's probably overvalued and due for a correction.", bias: null },
    ],
  },
];
export function StepBehavioralQuiz() {
  const setBehavioralBiases = useOnboardingStore(s => s.setBehavioralBiases);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedBiases, setSelectedBiases] = useState<BehavioralBias[]>([]);

  useEffect(() => {
    if (currentQuestionIndex >= questions.length) {
      setBehavioralBiases(selectedBiases);
      // The parent component will handle navigation on completion
    }
  }, [currentQuestionIndex, selectedBiases, setBehavioralBiases]);

  const handleAnswer = (bias: BehavioralBias | null) => {
    if (bias) {
      setSelectedBiases(prevBiases => [...new Set([...prevBiases, bias])]);
    }
    setCurrentQuestionIndex(currentQuestionIndex + 1);
  };

  if (currentQuestionIndex >= questions.length) {
    return null; // Or a loading/completion spinner
  }

  const question = questions[currentQuestionIndex];
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-2xl mx-auto"
    >
      <h2 className="text-3xl font-bold text-center mb-2 font-display">Behavioral Nudge Quiz</h2>
      <p className="text-center text-muted-foreground mb-8">A few quick questions to understand how you think about investing.</p>
      <Card className="overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestionIndex}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
          >
            <CardHeader>
              <CardTitle>Question {currentQuestionIndex + 1}/{questions.length}</CardTitle>
              <CardDescription className="text-lg pt-2">{question.question}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col space-y-4">
                {question.answers.map((answer, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="lg"
                    className="justify-start h-auto py-3 text-left"
                    onClick={() => handleAnswer(answer.bias as BehavioralBias | null)}
                  >
                    {answer.text}
                  </Button>
                ))}
              </div>
            </CardContent>
          </motion.div>
        </AnimatePresence>
      </Card>
    </motion.div>
  );
}