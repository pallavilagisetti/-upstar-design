
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScoreGauge } from './score-gauge';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from 'recharts';
import { BrainCircuit, Unlock, Target, ArrowRight, Rocket, ThumbsUp, Wand2, HelpCircle, CheckCircle } from 'lucide-react';
import { provideContextualAiGuidance } from '@/ai/flows/provide-contextual-ai-guidance';
import { useState, useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

const HelpTooltip = ({ content }: { content: string }) => (
    <Popover>
        <PopoverTrigger asChild>
            <HelpCircle className="h-4 w-4 text-muted-foreground cursor-help" />
        </PopoverTrigger>
        <PopoverContent className="w-80">
            <p className="text-sm">{content}</p>
        </PopoverContent>
    </Popover>
);

const RoleFitTimeline = ({ score }: { score: number }) => {
  const levels = [
    { name: 'Fit', threshold: 50, icon: <Wand2 className="h-5 w-5" /> },
    { name: 'Good Fit', threshold: 70, icon: <ThumbsUp className="h-5 w-5" /> },
    { name: 'Match', threshold: 85, icon: <Rocket className="h-5 w-5" /> },
  ];

  let activeLevel = -1;
  for (let i = levels.length - 1; i >= 0; i--) {
    if (score >= levels[i].threshold) {
      activeLevel = i;
      break;
    }
  }

  return (
    <div className="w-full pt-2">
      <div className="flex items-start justify-between relative">
        <div className="absolute left-0 top-5 w-full h-1 bg-border"></div>
        <div 
          className="absolute left-0 top-5 h-1 bg-yellow-500 transition-all duration-500"
          style={{ width: activeLevel > -1 ? `${(activeLevel / (levels.length - 1)) * 100}%` : '0%' }}
        ></div>
        
        {levels.map((level, index) => {
          const isActive = index <= activeLevel;
          return (
            <div key={level.name} className="z-10 flex flex-col items-center">
              <div className={cn(
                "h-10 w-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 bg-card",
                isActive ? 'bg-card border-yellow-500 text-yellow-500' : 'border-border text-muted-foreground'
              )}>
                {level.icon}
              </div>
              <p className={cn(
                "text-xs mt-2 font-semibold",
                isActive ? 'text-yellow-500' : 'text-muted-foreground'
              )}>{level.name}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};


export function InsightsPanel({ user }: { user: any }) {
  const [guidance, setGuidance] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchGuidance = async () => {
      setIsLoading(true);
      try {
        const result = await provideContextualAiGuidance({
          profileSummary: `Your backend architecture skills significantly exceed industry peers in the MENA region. Consider targeting senior backend roles for optimal career growth.`,
          currentSection: 'Skill-Graph Dashboard - AI Insights',
        });
        setGuidance(result.guidanceText);
      } catch (error) {
        console.error('Failed to fetch guidance:', error);
        setGuidance('Could not load AI guidance at this time.');
      }
      setIsLoading(false);
    };
    fetchGuidance();
  }, [user.careerSummary]);

  return (
    <Card className="glass-morphism h-full">
      <CardHeader>
        <CardTitle className="font-headline text-xl md:text-2xl">Profile Insights</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-6 text-center">
        <ScoreGauge score={user.scores.profile} label="Overall Profile Score" />
        
        <div className="w-full p-4 rounded-lg bg-card border border-border">
           <div className="flex flex-col items-center gap-3">
              <div className="flex items-center justify-center gap-2">
                  <p className='text-sm text-muted-foreground'>Indicative Role-Fit</p>
                  <HelpTooltip content="This score indicates how well your skills align with your target roles and career path." />
              </div>
              <RoleFitTimeline score={user.scores.roleFit} />
            </div>
        </div>

        <div className="w-full">
            <div className="flex items-center justify-center gap-2 mb-2">
                <h3 className="font-semibold">Top Skills Breakdown</h3>
                <HelpTooltip content="A visual representation of your strongest skills based on your profile. Upgrade to see the full details." />
            </div>
          <div className="h-40 w-full blur-sm relative">
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-card/30 rounded-lg">
              <Button variant="secondary">
                <Unlock className="mr-2" /> Upgrade for Details
              </Button>
            </div>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={user.skillDistribution}>
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={value => `${value}`} />
                <Bar dataKey="value" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="flex flex-col gap-2 w-full">
          <h3 className="font-semibold flex items-center gap-2 justify-center">
            <BrainCircuit className="text-primary" /> AI Insights
          </h3>
          {isLoading ? (
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          ) : (
            <p className="text-sm md:text-base text-muted-foreground italic">"{guidance}"</p>
          )}
          <div className="bg-gradient-to-br from-primary/10 to-accent/10 p-4 rounded-lg border border-border/50 flex flex-col gap-4 mt-2">
            <div className="flex items-center gap-2 font-semibold justify-center">
              <Target className="text-primary" />
              Guided Learning Path
            </div>
            <div className="flex items-center justify-center text-xs md:text-sm text-center text-muted-foreground gap-2">
              <span>Advanced System Design</span> <ArrowRight size={16} /> <span>Cloud Architecture</span> <ArrowRight size={16} /> <span>Team Leadership</span>
            </div>
            <Button className="w-full bg-primary hover:bg-primary/90">Unlock Full Path</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
