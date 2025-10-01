
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function LoadingSpinner({ className }: { className?: string }) {
  return (
    <div className="flex h-full min-h-[200px] w-full items-center justify-center">
      <Loader2 className={cn('h-8 w-8 animate-spin text-primary', className)} />
    </div>
  );
}
