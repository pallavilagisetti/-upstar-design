
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScoreGauge } from '@/components/dashboard/score-gauge';
import { Progress } from '@/components/ui/progress';
import { Code, BrainCircuit, Users, Star, Rocket, ThumbsUp, Wand2, HelpCircle } from 'lucide-react';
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

const skillIcons: { [key: string]: React.ReactNode } = {
  'Backend Development': <Code className="h-5 w-5 text-accent" />,
  'System Architecture': <BrainCircuit className="h-5 w-5 text-accent" />,
  'Team Leadership': <Users className="h-5 w-5 text-accent" />,
};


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

export function InteractiveSidebar({ user }: { user: any }) {
  const [progress, setProgress] = useState<number[]>([]);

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
      }, 300 + index * 150)
    );

    return () => timers.forEach(clearTimeout);
  }, [user.topSkills, user.skillDistribution]);

  return (
    <Card className="w-full animate-fade-in-up animation-delay-400 bright-panel">
      <CardHeader>
        <CardTitle className="font-headline text-xl">Profile Snapshot</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-8">
        <div className="flex flex-col items-center gap-6">
            <ScoreGauge score={user.scores.profile} label="Profile Score" />
            <div className="w-full p-4 rounded-lg bg-card border border-border">
                <div className="flex flex-col items-center gap-3">
                    <div className="flex items-center justify-center gap-2">
                        <p className='text-sm text-muted-foreground'>Indicative Role-Fit</p>
                        <HelpTooltip content="This score indicates how well your skills align with your target roles and career path." />
                    </div>
                    <RoleFitTimeline score={user.scores.roleFit} />
                </div>
            </div>
        </div>
        
        <div>
           <div className="flex items-center gap-2 mb-4">
            <Star className="h-5 w-5 text-accent" />
            <h3 className="font-semibold">Top Skills</h3>
            <HelpTooltip content="Your highest-rated skills based on our AI analysis." />
          </div>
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
      </CardContent>
    </Card>
  );
}
