
'use client';

import { Suspense } from 'react';
import { Header } from "@/components/dashboard/header";
import { Footer } from "@/components/dashboard/footer";
import { ThemeProvider } from '@/context/theme-context';
import { LoadingSpinner } from '@/components/ui/loading-spinner';

function DashboardLayoutContent({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
        <div className="relative z-20">
          <Header />
        </div>
        <div className="relative z-10 container mx-auto max-w-7xl flex-grow">
          {children}
        </div>
        <div className="relative z-10">
          <Footer />
        </div>
    </ThemeProvider>
  );
}


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <DashboardLayoutContent>{children}</DashboardLayoutContent>
    </Suspense>
  );
}
