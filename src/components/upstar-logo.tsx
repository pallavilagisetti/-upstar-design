import { cn } from "@/lib/utils";
import Image from 'next/image';

export function UpstarLogo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 text-white", className)}>
      <Image
        src="/logo.png"
        alt="UpStar Logo"
        width={110}
        height={32}
        priority
      />
    </div>
  );
}
