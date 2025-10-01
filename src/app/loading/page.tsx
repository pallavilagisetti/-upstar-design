
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock } from 'lucide-react';
import Image from 'next/image';
import { cn } from "@/lib/utils";

const messages = [
  "AI analyzing your professional journey...",
  "Identifying transferable skills...",
  "Mapping your expertise to opportunities...",
  "Building your skill constellation...",
  "Scanning/Skilling your profile...",
  "AI is analyzing 500+ skill indicators in your profile...",
  "Our AI found unique strengths in your experience...",
  "AI-powered insights updating in real-time...",
];

export default function LoadingPage() {
  const [currentMessage, setCurrentMessage] = useState(messages[0]);
  const [progress, setProgress] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const messageInterval = setInterval(() => {
      setCurrentMessage(prevMessage => {
        const currentIndex = messages.indexOf(prevMessage);
        const nextIndex = (currentIndex + 1) % messages.length;
        return messages[nextIndex];
      });
    }, 2500);

    const progressInterval = setInterval(() => {
      setProgress(prev => (prev < 100 ? prev + 1 : 100));
    }, 100);

    const minLoadingTime = 5000;
    const redirectTimeout = setTimeout(() => {
       router.push('/dashboard?confetti=true');
    }, Math.max(minLoadingTime, 10000));

    return () => {
      clearInterval(messageInterval);
      clearInterval(progressInterval);
      clearTimeout(redirectTimeout);
    };
  }, [router]);

  return (
    
    <div className="flex h-screen w-full flex-col items-center justify-center bg-gradient-to-b from-[#1E125B] to-slate-950 bg-background p-4 overflow-hidden relative">
       
      {/* Dotted Grid */}
      <div className="absolute inset-0 z-0 overflow-hidden">
                {/* Grid layer */}
                <div
                  className="
                    absolute inset-0 
                    bg-[radial-gradient(white_1px,transparent_1px)]
                    [background-size:2rem_2rem]
                    opacity-30
                    animate-[spinGrid_120s_linear_infinite]
                    [transform:perspective(800px)_rotateX(60deg)]
                  "
                />
        </div>
       

      <div className="absolute inset-0 z-0 opacity-100">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-primary/20 to-accent/20 animate-pulsate-bg"></div>          
        
        {/* Bokeh Lights */}
        <div className="absolute h-48 w-48 rounded-full bg-primary/30 blur-3xl filter animate-[orbit_30s_linear_infinite] top-1/4 left-1/4"></div>
        <div className="absolute h-32 w-32 rounded-full bg-accent/30 blur-3xl filter animate-[orbit_45s_linear_infinite_reverse] bottom-1/4 right-1/4"></div>
        <div className="absolute h-24 w-24 rounded-full bg-primary/20 blur-2xl filter animate-[orbit_20s_ease-in-out_infinite] top-1/2 right-1/4"></div>
        <div className="absolute h-40 w-40 rounded-full bg-accent/20 blur-3xl filter animate-[orbit_35s_ease-in-out_infinite_reverse] bottom-1/3 left-1/2"></div>
      </div>
      
      <div className="z-10 flex flex-col items-center text-center">
        {/* Glowing Orb */}
        <div className="relative mb-8 h-48 w-48 flex items-center justify-center">
          <div className="absolute h-full w-full rounded-full bg-primary/30 animate-pulse-slower blur-xl"></div>
          <div className="absolute h-3/4 w-3/4 rounded-full bg-accent/30 animate-pulse-slower delay-200 blur-lg"></div>
          <div 
            className="absolute h-full w-full rounded-full border-2 border-primary/50 animate-pulse-slow animate-[spin_20s_linear_infinite]"
            style={{ transformOrigin: 'center' }}
          ></div>
          <div 
            className="absolute h-full w-full rounded-full border-t-2 border-t-accent animate-pulse-slower animate-[spin_15s_linear_infinite_reverse]"
            style={{ transformOrigin: 'center' }}
          ></div>
           <Image
            src="/icon.png"
            alt="UpStar Logo"
            width={80}
            height={80}
            priority
          />
        </div>

        <h2 key={currentMessage} className="mb-4 font-headline text-2xl font-semibold text-foreground animate-slide-up-and-fade-in">
          {currentMessage}
        </h2>
        
        <div className="w-full max-w-md rounded-full bg-muted/50">
          <div 
            className="h-2.5 rounded-full bg-gradient-to-r from-accent to-primary transition-all duration-150 ease-linear"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
      
      <footer className="absolute bottom-6 z-10 flex items-center gap-2 text-sm text-muted-foreground">
        <Lock size={14} />
        <span>Your data is secure.</span>
        <a href="/privacy" className="ml-2 underline hover:text-primary">Privacy Policy</a>
      </footer>
    </div>
  );
}
