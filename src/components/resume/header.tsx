'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Download, Printer } from 'lucide-react';
import { UpstarLogo } from '../upstar-logo';

export function Header() {
  const router = useRouter();

  const handlePrint = () => {
    window.print();
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 dark:bg-[#0b0f21]/80 backdrop-blur-lg shadow-sm print:hidden">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <UpstarLogo />
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => router.push('/dashboard')}>
            <ArrowLeft className="mr-2" />
            Back to Dashboard
          </Button>
          <Button onClick={handlePrint} className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Printer className="mr-2" />
            Print / Download PDF
          </Button>
        </div>
      </div>
    </header>
  );
}
