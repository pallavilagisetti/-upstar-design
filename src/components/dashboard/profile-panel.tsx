
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { generateAiCareerSummary } from '@/ai/flows/generate-ai-career-summary';
import { Linkedin, Share, Star, MapPin, Mail, Phone, Upload, UserPlus } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Code, BrainCircuit, Users, Bot } from 'lucide-react';
import { BenchmarkingDialog } from './benchmarking-dialog';
import { cn } from '@/lib/utils';

const skillIcons: { [key: string]: React.ReactNode } = {
  'Backend Development': <Code className="h-5 w-5 text-accent" />,
  'System Architecture': <BrainCircuit className="h-5 w-5 text-accent" />,
  'Team Leadership': <Users className="h-5 w-5 text-accent" />,
};

export function ProfilePanel({ user }: { user: any }) {
  const [summary, setSummary] = useState(user.careerSummary);
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState<number[]>([]);
  const [isBenchmarkingOpen, setIsBenchmarkingOpen] = useState(false);
  const searchParams = useSearchParams();

  useEffect(() => {
    if (searchParams.get('benchmark') === 'true') {
      setIsBenchmarkingOpen(true);
    }
  }, [searchParams]);

  useEffect(() => {
    const timers = user.topSkills.map((_: any, index: number) =>
      setTimeout(() => {
        setProgress(prev => {
          const newProgress = [...prev];
          newProgress[index] =
            user.skillDistribution.find((s: any) => s.name.includes(user.topSkills[index].name.split(' ')[0]))
              ?.value || 0;
          return newProgress;
        });
      }, 100 + index * 100)
    );

    return () => timers.forEach(clearTimeout);
  }, [user.topSkills, user.skillDistribution]);

  const handleGenerateSummary = async () => {
    setIsLoading(true);
    try {
      const professionalDetails = `
        Experience: ${user.experienceYears} years. 
        Top Skills: ${user.topSkills.map((s: any) => s.name).join(', ')}. 
        History: ${user.professionalBackground.map((p: any) => `${p.title} at ${p.company}`).join('; ')}.
      `;
      const result = await generateAiCareerSummary({ professionalDetails });
      setSummary(result.careerSummary);
    } catch (error) {
      console.error('Failed to generate summary:', error);
    }
    setIsLoading(false);
  };

  return (
    <>
      <Card className="h-full flex flex-col glass-morphism">
        <CardContent className="flex flex-col gap-6 text-center items-center pt-6 md:pt-8">
          <Avatar className="h-24 w-24 border-4 border-transparent">
            <AvatarImage src="/profile.jpg" alt={user.name} />
            <AvatarFallback>{user.name.substring(0, 2)}</AvatarFallback>
          </Avatar>

          <div className="flex flex-col gap-1">
            <h2 className="text-xl md:text-2xl font-bold font-headline">{user.name}</h2>
            <p className="text-sm md:text-base text-muted-foreground">{user.professionalBackground[0].title}</p>
            <div className="flex items-center justify-center gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4" /> <span>{user.contact.location}</span>
            </div>
          </div>

          <div className="w-full flex flex-col items-center gap-2">
             <Button className={cn("mx-auto center text-card-foreground", user.badge.tier === 3 ? 'bg-card hover:bg-card/90' : 'bg-yellow-600 hover:bg-yellow-700' )}>
              <Star className="mr-2 h-4 w-4 text-yellow-400 fill-yellow-400" />
              {user.badge.name}
            </Button>
            <Button asChild variant="outline" size="sm" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground border bg-transparent">
              <Link href="/resume">
                <Upload className="mr-2 h-4 w-4" />
                Export Profile
              </Link>
            </Button>
          </div>

          <div className="w-full text-left bg-muted/30 p-4 rounded-lg border border-border">
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              <Bot className="h-5 w-5 text-accent" />
              AI Summary
            </h3>
            {isLoading ? (
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">{summary}</p>
            )}
          </div>

          <div className="w-full text-left">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Star className="h-5 w-5 text-accent" />
              Top Skills
            </h3>
            <ul className="space-y-4">
              {user.topSkills.map((skill: any, index: number) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="w-8">{skillIcons[skill.name] || <Code className="h-5 w-5 text-accent" />}</div>
                  <div className="flex-1">
                    <p className="font-medium text-sm mb-1">{skill.name}</p>
                    <Progress
                      value={progress[index] || 0}
                      className="h-1.5 bg-primary/20 [&>div]:bg-gradient-to-r [&>div]:from-pink-500 [&>div]:to-cyan-400"
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="w-full text-left">
            <h3 className="font-semibold mb-4 flex items-center">Contact Details</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-accent" />
                <a href={`mailto:${user.contact.email}`} className="hover:text-primary">
                  {user.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-accent" />
                <span>{user.contact.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Linkedin className="h-4 w-4 text-accent" />
                <a href={user.contact.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                  LinkedIn Profile
                </a>
              </li>
            </ul>
          </div>
        </CardContent>
        <div className="mt-auto p-6 pt-0 flex flex-col gap-3">
          <Button
            onClick={() => setIsBenchmarkingOpen(true)}
            variant="outline"
            className="w-full bg-transparent border-accent text-accent hover:bg-accent hover:text-accent-foreground font-semibold"
          >
            <Share className="mr-2" /> Peer Benchmarking
          </Button>
          <Button
            variant="outline"
            className="w-full bg-transparent border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground"
          >
            <UserPlus className="mr-2" /> Invite Connections
          </Button>
        </div>
      </Card>
      <BenchmarkingDialog open={isBenchmarkingOpen} onOpenChange={setIsBenchmarkingOpen} />
    </>
  );
}
