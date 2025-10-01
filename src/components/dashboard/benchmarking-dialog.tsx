
'use client';

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { userProfile, opponentProfile } from '@/lib/mock-data';
import { Star, Swords, Medal, Copy, Award, ShieldCheck, Briefcase } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

const badgeColors: {[key: number]: string} = {
  1: 'bg-yellow-700 border-yellow-500',
  2: 'bg-slate-500 border-slate-300',
  3: 'text-yellow-400 border-yellow-500/50'
}

const badgeIcons: {[key: number]: React.ReactNode} = {
  1: <Medal className="w-5 h-5 text-yellow-500" />,
  2: <Award className="w-5 h-5 text-slate-300" />,
  3: <Trophy className="w-5 h-5 text-yellow-400" />
}

function Trophy(props: any) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.87 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.13 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>
  )
}

const ComparisonMetric = ({ label, userValue, opponentValue }: { label: string, userValue: number, opponentValue: number }) => {
    const userWins = userValue > opponentValue;
    const opponentWins = opponentValue > userValue;
    const total = userValue + opponentValue;
    const userPercent = total > 0 ? (userValue / total) * 100 : 50;

    return (
        <div className='flex flex-col gap-2'>
            <div className='flex justify-between items-center text-sm font-medium'>
                <span className={cn(userWins && 'text-primary')}>{userValue}</span>
                <span className='text-muted-foreground'>{label}</span>
                <span className={cn(opponentWins && 'text-accent')}>{opponentValue}</span>
            </div>
            <div className='flex h-2.5 rounded-full overflow-hidden bg-muted'>
                <div style={{ width: `${userPercent}%`}} className={cn('bg-primary transition-all duration-500', userWins && 'shadow-[0_0_10px] shadow-primary/50')}></div>
                <div style={{ width: `${100-userPercent}%`}} className={cn('bg-accent transition-all duration-500', opponentWins && 'shadow-[0_0_10px] shadow-accent/50')}></div>
            </div>
        </div>
    );
};

export function BenchmarkingDialog({ open, onOpenChange }: { open: boolean, onOpenChange: (open: boolean) => void }) {
  const { toast } = useToast();

  const handleCopyLink = () => {
    navigator.clipboard.writeText('https://upstar.ai/challenge/12345');
    toast({
      title: "Link Copied!",
      description: "Challenge link copied to your clipboard.",
    });
  };

  const UserCard = ({ user, isOpponent = false }: { user: any, isOpponent?: boolean }) => (
    <div className='flex flex-col items-center gap-2 md:gap-4 text-center'>
      <Avatar className='h-20 w-20 md:h-24 md:w-24 border-4 border-card'>
        <AvatarImage src={isOpponent ? user.avatar : '/profile.jpg'} alt={user.name} />
        <AvatarFallback>{user.name.substring(0, 2)}</AvatarFallback>
      </Avatar>
      <div className='flex flex-col'>
        <h3 className='font-headline text-lg md:text-2xl'>{user.name}</h3>
        <p className='text-muted-foreground text-sm md:text-base'>{user.professionalBackground[0].title}</p>
      </div>
      <div className={cn('flex items-center gap-2 rounded-full px-3 py-1 md:px-4 md:py-1.5 text-xs md:text-sm font-semibold border', badgeColors[user.badge.tier] || 'bg-muted border-border')}>
          {badgeIcons[user.badge.tier] || <Star className="w-4 h-4" />}
          <span>{user.badge.name}</span>
      </div>
       <div className='text-5xl md:text-6xl font-bold font-headline tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-foreground to-muted-foreground'>
            {user.scores.profile}
        </div>
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl w-[95vw] sm:w-full p-0 bright-panel grid grid-rows-[auto_1fr_auto] max-h-[90vh]">
        
        <ScrollArea>
        <DialogHeader className="p-4 md:p-8 pb-0 relative overflow-hidden">
            <DialogTitle className="sr-only">Peer Benchmarking</DialogTitle>
            <div className="absolute inset-0 z-0 opacity-20">
                <div className="absolute h-full w-full bg-gradient-to-tr from-primary/50 via-transparent to-accent/50"></div>
                <div className="absolute h-96 w-96 rounded-full bg-primary/30 blur-3xl filter -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2"></div>
                <div className="absolute h-80 w-80 rounded-full bg-accent/30 blur-3xl filter translate-x-1/2 translate-y-1/2 bottom-0 right-0"></div>
            </div>

            <div className='relative z-10 py-10 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-4 md:gap-8'>
                <UserCard user={userProfile} />
                <Separator className="my-2 md:hidden" />
                <Swords className="h-8 w-8 md:h-12 md:w-12 text-primary mx-auto md:mx-0 my-2 md:my-0 rotate-90 md:rotate-0" />
                <Separator className="my-2 md:hidden" />
                <UserCard user={opponentProfile} isOpponent={true} />
            </div>
        </DialogHeader>

          <div className="p-6 md:p-8">
            <div className='pt-8'>
              <h3 className='font-headline text-xl mb-6 text-center'>Head-to-Head Comparison</h3>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6'>
                  <div className='flex flex-col gap-4'>
                    <h4 className='font-semibold flex items-center gap-2'><ShieldCheck className="text-primary" /> Skill Breakdown</h4>
                    <ComparisonMetric label="Backend" userValue={userProfile.skillDistribution[0].value} opponentValue={opponentProfile.skillDistribution[0].value} />
                    <ComparisonMetric label="Frontend" userValue={userProfile.skillDistribution[1].value} opponentValue={opponentProfile.skillDistribution[1].value} />
                    <ComparisonMetric label="DevOps" userValue={userProfile.skillDistribution[2].value} opponentValue={opponentProfile.skillDistribution[2].value} />
                    <ComparisonMetric label="System Arch" userValue={userProfile.skillDistribution[4].value} opponentValue={opponentProfile.skillDistribution[4].value} />
                    <ComparisonMetric label="Soft Skills" userValue={userProfile.skillDistribution[3].value} opponentValue={opponentProfile.skillDistribution[3].value} />
                  </div>
                  <div className='flex flex-col gap-4'>
                    <h4 className='font-semibold flex items-center gap-2'><Briefcase className="text-primary" /> Stats Overview</h4>
                     <ComparisonMetric label="Experience Years" userValue={userProfile.experienceYears} opponentValue={opponentProfile.experienceYears} />
                    <ComparisonMetric label="Projects" userValue={userProfile.skillDistribution.find(s => s.name === 'Projects')?.value ?? 0} opponentValue={opponentProfile.skillDistribution.find(s => s.name === 'Projects')?.value ?? 0} />
                    <ComparisonMetric label="Credentials" userValue={userProfile.skillDistribution.find(s => s.name === 'Certs')?.value ?? 0} opponentValue={opponentProfile.skillDistribution.find(s => s.name === 'Certs')?.value ?? 0} />
                  </div>
              </div>
            </div>
          </div>
        </ScrollArea>
        <DialogFooter className="p-6 bg-background/30 flex-row justify-center sm:justify-center border-t border-border">
          <Button onClick={handleCopyLink} className='bg-primary text-primary-foreground'>
            <Copy className="mr-2" /> Share Challenge
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
