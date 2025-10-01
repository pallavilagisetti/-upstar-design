
'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { ProfilePanel } from "@/components/dashboard/profile-panel";
import { InsightsPanel } from "@/components/dashboard/insights-panel";
import { JobsPanel } from "@/components/dashboard/jobs-panel";
import { userProfile, jobMatches } from "@/lib/mock-data";
import { Confetti } from '@/components/dashboard/confetti';
import { LoadingSpinner } from '@/components/ui/loading-spinner';

function DashboardPageContent() {
  const searchParams = useSearchParams();
  const showConfetti = searchParams.get('confetti') === 'true';

  return (
    <>
      {showConfetti && <Confetti />}
      <div className="w-full text-foreground p-4 md:p-6 lg:p-8">
        <main className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 flex flex-col gap-8 animate-fade-in-up">
              <ProfilePanel user={userProfile} />
            </div>
            <div className="lg:col-span-1 flex flex-col gap-8 animate-fade-in-up animation-delay-200">
              <InsightsPanel user={userProfile} />
            </div>
            <div className="lg:col-span-1 flex flex-col gap-8 animate-fade-in-up animation-delay-400">
              <JobsPanel jobs={jobMatches} />
            </div>
          </div>
        </main>
      </div>
    </>
  );
}

export default function DashboardPage() {
    return (
        <Suspense fallback={<LoadingSpinner />}>
            <DashboardPageContent />
        </Suspense>
    )
}
