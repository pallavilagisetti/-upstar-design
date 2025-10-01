
'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Briefcase,
  MapPin,
  DollarSign,
  Clock,
  Users,
  BarChart,
} from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const logos: { [key: string]: React.ReactNode } = {
  '/placeholder-logo-1.svg': (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="40" height="40" rx="8" fill="#F12865" fillOpacity="0.1" />
      <path
        d="M20 10L26 20L20 30L14 20L20 10Z"
        stroke="#F12865"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  '/placeholder-logo-2.svg': (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="40" height="40" rx="8" fill="#1EC2E6" fillOpacity="0.1" />
      <circle cx="20" cy="20" r="8" stroke="#1EC2E6" strokeWidth="2" />
    </svg>
  ),
  '/placeholder-logo-3.svg': (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="40" height="40" rx="8" fill="#FFFFFF" fillOpacity="0.1" />
      <rect x="12" y="12" width="16" height="16" rx="2" stroke="hsl(var(--foreground))" strokeWidth="2" />
    </svg>
  ),
  '/placeholder-logo-4.svg': (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="40" height="40" rx="8" fill="#F12865" fillOpacity="0.1" />
      <path
        d="M12 28L20 12L28 28H12Z"
        stroke="#F12865"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  '/placeholder-logo-5.svg': (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="40" height="40" rx="8" fill="#1EC2E6" fillOpacity="0.1" />
      <path
        d="M14 14H26V26H14V14Z"
        stroke="#1EC2E6"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M14 20H26" stroke="#1EC2E6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M20 14V26" stroke="#1EC2E6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

export function JobCard({ job }: { job: any }) {
    const matchColor = job.matchQuality > 85 ? 'text-green-500' : job.matchQuality > 75 ? 'text-yellow-500' : 'text-orange-500';
  
  return (
    <Card className="w-full max-w-md mx-auto shadow-2xl shadow-primary/10 glass-morphism">
      <CardHeader>
        <div className="flex flex-row items-start gap-4 space-y-0">
          <div className="flex-shrink-0">{logos[job.logoUrl]}</div>
          <div className="flex-1 min-w-0">
            <CardTitle className="font-headline text-xl md:text-2xl">{job.title}</CardTitle>
          </div>
          <div className="flex flex-col items-end gap-1 flex-shrink-0">
              <div className={`flex items-center gap-1.5 font-bold ${matchColor} text-base md:text-lg`}>
                  <BarChart size={16} />
                  <span>{job.matchQuality}%</span>
              </div>
              <p className="text-xs text-muted-foreground">Match</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-muted-foreground text-sm pt-2">
            <div className="flex items-center gap-1.5">
              <Briefcase size={14} />
              <span>{job.company}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin size={14} />
              <span>{job.location}</span>
            </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 pt-0">
        <p className="text-muted-foreground text-sm md:text-base">
          Help us scale our platform to millions of users. Perfect opportunity
          for someone who loves both frontend and backend development.
        </p>

        <Separator />

        <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">JavaScript</Badge>
            <Badge variant="secondary">React</Badge>
            <Badge variant="secondary">Node.js</Badge>
            <Badge variant="secondary">MongoDB</Badge>
        </div>

        <Separator />

         <div className="grid grid-cols-2 gap-4 text-xs md:text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
                <DollarSign size={16} className="text-accent"/>
                <span className="font-semibold text-card-foreground">$100k - $140k</span>
            </div>
             <div className="flex items-center gap-2 text-muted-foreground">
                <Briefcase size={16} className="text-accent"/>
                <span className="font-semibold text-card-foreground">Full-time</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
                <Clock size={16} className="text-accent"/>
                <span>Posted 1 day ago</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
                <Users size={16} className="text-accent"/>
                <span>15 applicants</span>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
