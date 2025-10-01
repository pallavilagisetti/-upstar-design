
'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { UpstarLogo } from '@/components/upstar-logo';
import { ArrowRight, Mail, Lock, LogIn } from 'lucide-react';
import { LoadingSpinner } from '@/components/ui/loading-spinner';

function AuthContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isLogin = searchParams.get('type') === 'login';

  const [agreed, setAgreed] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleContinue = () => {
    if (isLogin) {
      // Handle email/password login
      console.log('Logging in with:', email, password);
      router.push('/dashboard');
    } else {
      if (agreed) {
        router.push('/loading');
      }
    }
  };

  const getTitle = () => (isLogin ? 'Welcome Back' : 'One Last Step');
  const getDescription = () => (isLogin ? 'Log in to continue to your Skill-Graph.' : 'Connect your LinkedIn profile to get the most out of UpStar.');

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center bg-gradient-to-b from-[#1E125B] bg-background to-slate-950 p-4 overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute h-96 w-96 rounded-full bg-primary/50 blur-3xl filter -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2"></div>
        <div className="absolute h-80 w-80 rounded-full bg-accent/50 blur-3xl filter translate-x-1/2 translate-y-1/2 bottom-0 right-0"></div>
      </div>

      <div className="absolute inset-0 z-0 opacity-60">
        <div className="absolute h-96 w-96 rounded-full bg-primary/50 blur-3xl filter animate-[swirl_20s_ease-in-out_infinite] -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2"></div>
        <div className="absolute h-80 w-80 rounded-full bg-accent/50 blur-3xl filter animate-[swirl_25s_ease-in-out_infinite_reverse] translate-x-1/2 translate-y-1/2 bottom-0 right-0"></div>
        <div className="absolute h-64 w-64 rounded-full bg-primary/30 blur-3xl filter animate-[swirl_30s_ease-in-out_infinite] -translate-y-1/4 top-1/4 right-1/4"></div>
        <div className="absolute h-72 w-72 rounded-full bg-accent/30 blur-3xl filter animate-[swirl_35s_ease-in-out_infinite_reverse] -translate-x-1/2 bottom-1/4 left-1/4"></div>
        <div className="absolute inset-0 bg-[radial-gradient(white_1px,transparent_1px)] [background-size:2rem_2rem] opacity-30 animate-[spinGrid_120s_linear_infinite] [transform:perspective(800px)_rotateX(60deg)]" />
      </div>
      <header className="absolute top-0 left-0 right-0 p-8">
        <div className="mx-auto max-w-7xl flex justify-between items-center">
          <Link href="/">
            <UpstarLogo />
          </Link>
        </div>
      </header>

      <main className="z-10 flex flex-col items-center">
        <Card className="w-full max-w-md glass-morphism">
          <CardHeader className="text-center">
            <CardTitle className="font-headline text-3xl mb-5">{getTitle()}</CardTitle>
            <CardDescription>{getDescription()}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {isLogin && (
              <div className="space-y-4">
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-primary" />
                  <Input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="pl-10" />
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-primary" />
                  <Input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="pl-10" />
                </div>
              </div>
            )}
            
            <Button variant="outline" className="w-full bg-white/10 border-white/20 hover:bg-white/20 text-white font-semibold text-base py-6">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="mr-2">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
              Connect with LinkedIn
            </Button>
            
            {!isLogin && (
              <div className="flex items-start space-x-3">
                <Checkbox id="terms" checked={agreed} onCheckedChange={(checked) => setAgreed(checked as boolean)} className="mt-0.5" />
                <div className="grid gap-1.5 leading-6 mb-5">
                  <Label htmlFor="terms" className="text-sm font-medium leading-2 peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    I agree to the UpStar{' '}
                    <Link href="/terms" className="underline text-primary hover:text-primary/90">
                      Terms of Service
                    </Link>{' '}
                    and{' '}
                    <Link href="/privacy" className="underline text-primary hover:text-primary/90">
                      Privacy Policy
                    </Link>
                    .
                  </Label>
                </div>
              </div>
            )}

          </CardContent>
          <CardFooter>
            <Button
              onClick={handleContinue}
              disabled={!agreed && !isLogin}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-base py-6"
            >
              Continue
              <ArrowRight className="ml-2" />
            </Button>
          </CardFooter>
        </Card>
      </main>
    </div>
  );
}


export default function AuthPage() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <AuthContent />
    </Suspense>
  );
}
