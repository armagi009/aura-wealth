import { useOnboardingStore } from '@/store/onboarding-store';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
const steps = [
  { id: 0, name: 'Goal Fabric' },
  { id: 1, name: 'Financial DNA' },
  { id: 2, name: 'Behavioral Quiz' },
];
export function OnboardingStepper() {
  const currentStep = useOnboardingStore(s => s.currentStep);
  const goToStep = useOnboardingStore(s => s.goToStep);
  return (
    <nav aria-label="Progress">
      <ol role="list" className="flex items-center">
        {steps.map((step, stepIdx) => (
          <li key={step.name} className={cn('relative', { 'pr-8 sm:pr-20': stepIdx !== steps.length - 1 })}>
            {step.id < currentStep ? (
              <>
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className="h-0.5 w-full bg-teal-500" />
                </div>
                <button
                  onClick={() => goToStep(step.id)}
                  className="relative flex h-8 w-8 items-center justify-center rounded-full bg-teal-500 transition-transform hover:scale-110"
                >
                  <Check className="h-5 w-5 text-white" aria-hidden="true" />
                  <span className="sr-only">{step.name}</span>
                </button>
              </>
            ) : step.id === currentStep ? (
              <>
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className="h-0.5 w-full bg-gray-200" />
                </div>
                <div
                  className="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-teal-500 bg-white"
                  aria-current="step"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-teal-500" aria-hidden="true" />
                  <span className="sr-only">{step.name}</span>
                </div>
              </>
            ) : (
              <>
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className="h-0.5 w-full bg-gray-200" />
                </div>
                <div className="group relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-gray-300 bg-white transition-colors hover:border-gray-400">
                  <span className="sr-only">{step.name}</span>
                </div>
              </>
            )}
             <span className="absolute top-10 -left-2 w-20 text-center text-xs font-medium text-muted-foreground">{step.name}</span>
          </li>
        ))}
      </ol>
    </nav>
  );
}