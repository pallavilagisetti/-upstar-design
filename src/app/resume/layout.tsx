
'use client';

import { Suspense } from 'react';
import { Header } from "@/components/dashboard/header";
import { Footer } from "@/components/resume/footer";
import { ThemeProvider } from '@/context/theme-context';
import { Breadcrumbs } from '@/components/ui/breadcrumbs';
import { LoadingSpinner } from '@/components/ui/loading-spinner';


function ResumeLayoutContent({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
        <div className="relative z-20 print:hidden">
          <Header />
        </div>
        <div className="relative z-10 container mx-auto max-w-7xl flex-grow">
          <div className="px-4 print:hidden">
              <Breadcrumbs />
          </div>
          <main className="p-4 md:p-6 lg:p-8">
            {children}
          </main>
        </div>
        <div className="relative z-10">
          <Footer />
        </div>
    </ThemeProvider>
  );
}


export default function ResumeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <ResumeLayoutContent>{children}</ResumeLayoutContent>
    </Suspense>
  );
}
