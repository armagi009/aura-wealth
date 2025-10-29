import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useOnboardingStore } from '@/store/onboarding-store';
import { OnboardingStepper } from '@/components/onboarding/OnboardingStepper';
import { StepGoalFabric } from '@/components/onboarding/StepGoalFabric';
import { StepFinancialDNA } from '@/components/onboarding/StepFinancialDNA';
import { StepBehavioralQuiz } from '@/components/onboarding/StepBehavioralQuiz';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Sparkles, Loader2 } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';
import { v4 as uuidv4 } from 'uuid';
import { toast } from 'sonner';
import { Toaster } from '@/components/ui/sonner';
const steps = [
  <StepGoalFabric key="step1" />,
  <StepFinancialDNA key="step2" />,
  <StepBehavioralQuiz key="step3" />,
];
export function OnboardingPage() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const currentStep = useOnboardingStore(s => s.currentStep);
  const totalSteps = useOnboardingStore(s => s.totalSteps);
  const nextStep = useOnboardingStore(s => s.nextStep);
  const prevStep = useOnboardingStore(s => s.prevStep);
  const submitProfile = useOnboardingStore(s => s.submitProfile);
  const setUserId = useOnboardingStore(s => s.setUserId);
  const userId = useOnboardingStore(s => s.userId);
  useEffect(() => {
    if (!userId) {
      const newUserId = uuidv4();
      setUserId(newUserId);
      localStorage.setItem('aura_user_id', newUserId);
    }
  }, [userId, setUserId]);
  const isLastStep = currentStep === totalSteps - 1;
  const handleNext = async () => {
    if (isLastStep) {
      setIsSubmitting(true);
      toast.info('Generating your hyper-personalized plan...');
      try {
        await submitProfile();
        toast.success('Your plan is ready!');
        navigate('/dashboard');
      } catch (error) {
        console.error("Failed to submit profile:", error);
        toast.error('Something went wrong. Please try again.');
      } finally {
        setIsSubmitting(false);
      }
    } else {
      nextStep();
    }
  };
  return (
    <>
      <Toaster richColors />
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-7xl mx-auto">
          <header className="flex flex-col items-center justify-center mb-12 space-y-6">
            <a href="/" className="flex items-center gap-2 text-2xl font-bold font-display text-gray-800">
              <div className="w-8 h-8 rounded-lg bg-teal-500 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              Aura Wealth
            </a>
            <OnboardingStepper />
          </header>
          <main className="flex-grow flex flex-col items-center justify-center">
            <div className="flex-grow flex items-center justify-center">
              <AnimatePresence mode="wait">
                {steps[currentStep]}
              </AnimatePresence>
            </div>
            <footer className="mt-12 flex items-center justify-between w-full max-w-4xl mx-auto">
              <Button variant="ghost" onClick={prevStep} disabled={currentStep === 0 || isSubmitting}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
              <Button onClick={handleNext} className="bg-teal-500 hover:bg-teal-600 text-white" disabled={isSubmitting}>
                {isSubmitting ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : isLastStep ? (
                  'Generate My Plan'
                ) : (
                  'Continue'
                )}
                {!isLastStep && !isSubmitting && <ArrowRight className="ml-2 h-4 w-4" />}
              </Button>
            </footer>
          </main>
        </div>
      </div>
    </>
  );
}