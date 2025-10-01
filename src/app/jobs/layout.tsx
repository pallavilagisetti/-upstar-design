
'use client';

import { Suspense } from 'react';
import { Header } from "@/components/dashboard/header";
import { Footer } from "@/components/dashboard/footer";
import { ThemeProvider } from '@/context/theme-context';
import { Breadcrumbs } from '@/components/ui/breadcrumbs';
import { LoadingSpinner } from '@/components/ui/loading-spinner';

function JobsLayoutContent({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
        <div className="relative z-20">
          <Header />
        </div>
        <div className="relative z-10 container mx-auto max-w-7xl flex-grow flex flex-col pb-40">
            <div className="px-4">
                <Breadcrumbs />
            </div>
            {children}
        </div>
        <div className="relative z-10">
            <Footer />
        </div>
    </ThemeProvider>
  );
}

export default function JobsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <JobsLayoutContent>{children}</JobsLayoutContent>
    </Suspense>
  );
}
