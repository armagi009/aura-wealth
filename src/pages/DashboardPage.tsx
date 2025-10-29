import { useEffect, useState, useCallback } from 'react';
import { NetWorthSummary } from '@/components/dashboard/NetWorthSummary';
import { GoalBridge } from '@/components/dashboard/GoalBridge';
import { PortfolioWhy } from '@/components/dashboard/PortfolioWhy';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Sparkles, Bell, AlertTriangle, Link as LinkIcon } from 'lucide-react';
import { api } from '@/lib/api-client';
import type { ProfileState } from '@shared/types';
import { LinkAccountSheet } from '@/components/dashboard/LinkAccountSheet';
import { Toaster } from '@/components/ui/sonner';

function DashboardSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <CardSkeleton />
      <div className="lg:col-span-2">
        <CardSkeleton />
      </div>
      <div className="lg:col-span-3">
        <CardSkeleton />
      </div>
    </div>
  );
}

function CardSkeleton() {
  return (
    <div className="p-6 bg-white rounded-lg shadow">
      <Skeleton className="h-6 w-1/2 mb-4" />
      <Skeleton className="h-4 w-3/4 mb-6" />
      <div className="space-y-4">
        <Skeleton className="h-8 w-full" />
        <Skeleton className="h-8 w-full" />
        <Skeleton className="h-8 w-full" />
      </div>
    </div>
  );
}

export function DashboardPage() {
  const [profileState, setProfileState] = useState<ProfileState | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isLinkAccountSheetOpen, setIsLinkAccountSheetOpen] = useState(false);
  const fetchPlan = useCallback(async () => {
    setLoading(true);
    const userId = localStorage.getItem('aura_user_id');
    if (!userId) {
      setError("No user session found. Please start over.");
      setLoading(false);
      return;
    }
    try {
      const data = await api<ProfileState>(`/api/plan/${userId}`);
      setProfileState(data);
      setError(null);
    } catch (err) {
      console.error("Failed to fetch plan:", err);
      setError("Could not load your financial plan. Please try again later.");
    } finally {
      setLoading(false);
    }
  }, [setLoading, setError, setProfileState]);
  useEffect(() => {
    fetchPlan();
  }, [fetchPlan]);
  return (
    <>
      <Toaster richColors />
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
            <a href="/" className="flex items-center gap-2 text-xl font-bold font-display text-gray-800">
              <div className="w-8 h-8 rounded-lg bg-teal-500 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              Aura Wealth
            </a>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon">
                <Bell className="h-5 w-5 text-gray-600" />
              </Button>
              <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center font-semibold text-gray-600">
                AA
              </div>
            </div>
          </div>
        </header>
        <main>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="py-8 md:py-10 lg:py-12">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold text-gray-900 font-display mb-2">
                    Welcome back, Anya
                  </h1>
                  <p className="text-lg text-muted-foreground">
                    Here's your hyper-personalized financial picture.
                  </p>
                </div>
                <Button onClick={() => setIsLinkAccountSheetOpen(true)} className="mt-4 sm:mt-0">
                  <LinkIcon className="mr-2 h-4 w-4" />
                  Link Account
                </Button>
              </div>
              {loading && <DashboardSkeleton />}
              {error && (
                <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md" role="alert">
                  <div className="flex">
                    <div className="py-1"><AlertTriangle className="h-6 w-6 text-red-500 mr-4" /></div>
                    <div>
                      <p className="font-bold">Error</p>
                      <p>{error}</p>
                    </div>
                  </div>
                </div>
              )}
              {profileState && !loading && !error && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <NetWorthSummary summary={profileState.financialSummary} />
                  <GoalBridge goals={profileState.profile.goals} plan={profileState.plan} />
                  <PortfolioWhy plan={profileState.plan} />
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
      <LinkAccountSheet
        open={isLinkAccountSheetOpen}
        onOpenChange={setIsLinkAccountSheetOpen}
        onAccountLinked={fetchPlan}
      />
    </>
  );
}