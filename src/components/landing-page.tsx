"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Bot } from "lucide-react";
import { cn } from "@/lib/utils";
import { UpstarLogo } from "./upstar-logo";

export function LandingPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-background p-4 text-center">
      <div className="absolute inset-0 z-0 opacity-40 animate-fade-in">
        {/* Swirling Blurs */}
        <div className="absolute h-96 w-96 rounded-full bg-primary/50 blur-3xl filter animate-[swirl_20s_ease-in-out_infinite] -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2"></div>
        <div className="absolute h-80 w-80 rounded-full bg-accent/50 blur-3xl filter animate-[swirl_25s_ease-in-out_infinite_reverse] translate-x-1/2 translate-y-1/2 bottom-0 right-0"></div>
        <div className="absolute h-64 w-64 rounded-full bg-primary/30 blur-3xl filter animate-[swirl_30s_ease-in-out_infinite] -translate-y-1/4 top-1/4 right-1/4"></div>
        <div className="absolute h-72 w-72 rounded-full bg-accent/30 blur-3xl filter animate-[swirl_35s_ease-in-out_infinite_reverse] -translate-x-1/2 bottom-1/4 left-1/4"></div>

        {/* Dotted Grid */}
        <div
          className={cn(
            "absolute inset-0 z-0",
            "bg-[radial-gradient(hsl(var(--primary)/0.1)_1px,transparent_1px)]",
            "[background-size:1.5rem_1.5rem]",
            "[mask-image:radial-gradient(ellipse_at_center,black_0%,transparent_70%)]",
            "animate-[spin_40s_linear_infinite]"
          )}
        />
        <div
          className="bg-red absolute h-full w-full rounded-full bg-primary/30 animate-pulse"
        />
        <div
          className="absolute h-full w-full rounded-full bg-accent/30 animate-pulse"
        />
      </div>
       <header className="absolute top-0 left-0 right-0 p-8">
        <div className="mx-auto max-w-7xl flex justify-start">
            <UpstarLogo />
        </div>
      </header>
      <main className="z-10 flex flex-col items-center gap-6">
        <div className="flex items-center gap-2 rounded-full border border-primary/50 bg-primary/10 px-4 py-1 text-sm text-primary">
          <Bot size={16} />
          <span>AI-Powered Career Co-Pilot</span>
        </div>
        <h1 className="font-headline text-5xl font-bold tracking-tighter text-foreground md:text-7xl">
          Build Yours Skill-Graph.
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Transform your resume into a dynamic Skill-Graph. Get AI-driven insights,
          discover your strengths, and find your perfect job match.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
            <Link href="/loading">
              Upload Resume
              <ArrowRight className="ml-2" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/profile-confirmation">
              No Resume? Create Profile Manually
            </Link>
          </Button>
        </div>
        <div className="mt-8 flex flex-col items-center gap-4">
            <p className="text-sm text-muted-foreground">Or sign up with</p>
            <Button variant="outline" className="w-full sm:w-auto">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="mr-2">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
                Continue with LinkedIn
            </Button>
        </div>
      </main>
      <footer className="absolute bottom-4 z-10 text-sm text-muted-foreground">
        © {new Date().getFullYear()} UpStar. All Rights Reserved.
      </footer>
    </div>
  );
}
