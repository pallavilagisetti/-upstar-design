
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Unlock, ExternalLink } from "lucide-react";
import Link from 'next/link';

const MatchIndicator = ({ quality }: { quality: number }) => {
    let color = "bg-red-500";
    if (quality > 85) color = "bg-green-500";
    else if (quality > 75) color = "bg-yellow-500";
    
    return (
        <div className="flex flex-col items-end gap-2">
            <div className="flex items-center gap-2">
                <div className={`w-2.5 h-2.5 rounded-full ${color}`} />
                <span className="text-sm font-semibold">{quality}%</span>
            </div>
            <ExternalLink className="w-4 h-4 text-muted-foreground" />
        </div>
    )
}

export function JobsPanel({ jobs }: { jobs: any[] }) {
    const visibleJobs = jobs.slice(0, 5);
    const premiumJobs = jobs.slice(0, 7);

    const logos: { [key: string]: React.ReactNode } = {
        "/placeholder-logo-1.svg": <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="8" fill="#F12865" fillOpacity="0.1"/><path d="M20 10L26 20L20 30L14 20L20 10Z" stroke="#F12865" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
        "/placeholder-logo-2.svg": <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="8" fill="#1EC2E6" fillOpacity="0.1"/><circle cx="20" cy="20" r="8" stroke="#1EC2E6" strokeWidth="2"/></svg>,
        "/placeholder-logo-3.svg": <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="8" fill="#FFFFFF" fillOpacity="0.1"/><rect x="12" y="12" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="2"/></svg>,
        "/placeholder-logo-4.svg": <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="8" fill="#F12865" fillOpacity="0.1"/><path d="M12 28L20 12L28 28H12Z" stroke="#F12865" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
        "/placeholder-logo-5.svg": <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="8" fill="#1EC2E6" fillOpacity="0.1"/><path d="M14 14H26V26H14V14Z" stroke="#1EC2E6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14 20H26" stroke="#1EC2E6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M20 14V26" stroke="#1EC2E6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
    };

    const TopJobCard = ({ job }: { job: any }) => (
        <Link href="/jobs" className="block">
            <div className="flex items-center gap-4 p-4 rounded-lg bg-muted border border-border hover:bg-muted/80 cursor-pointer h-24">
                <div className="flex-shrink-0">{logos[job.logoUrl]}</div>
                <div className="flex-1 flex flex-col justify-center">
                    <h4 className="font-semibold text-sm md:text-base leading-tight">{job.title}</h4>
                    <p className="text-xs md:text-sm text-muted-foreground mt-1">{job.company} &middot; {job.location}</p>
                </div>
                <MatchIndicator quality={job.matchQuality} />
            </div>
        </Link>
    );
    
    const JobCard = ({ job, blurred }: { job: any, blurred?: boolean }) => (
       <Link href="/jobs" className={`block ${blurred ? 'pointer-events-none' : ''}`}>
            <div className={`flex items-center gap-4 p-3 rounded-lg ${blurred ? '' : 'hover:bg-muted/50 cursor-pointer'}`}>
                <div className="flex-shrink-0">{logos[job.logoUrl]}</div>
                {!blurred && (
                    <div className="flex-1">
                        <h4 className="font-semibold text-sm">{job.title}</h4>
                        <p className="text-xs text-muted-foreground">{job.company}</p>
                        <div className="flex items-center gap-1 text-muted-foreground mt-1">
                            <MapPin className="w-3 h-3" /> <span className="text-[11px]">{job.location}</span>
                        </div>
                    </div>
                )}
                {!blurred && <span className="text-xs font-medium">{job.matchQuality > 85 ? 'Strong Match' : job.matchQuality > 75 ? 'Good Match' : 'Fair Match'}</span>}
            </div>
        </Link>
    );

    return (
        <Card className="glass-morphism h-full flex flex-col">
            <CardHeader>
                <CardTitle className="font-headline text-xl md:text-2xl">Job Application Insights</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col gap-4">
                <div>
                    <h3 className="font-semibold mb-2">Top 5 Job Matches</h3>
                    <div className="space-y-3">
                        {visibleJobs.map(job => <TopJobCard key={job.id} job={job} />)}
                    </div>
                </div>
                
                <div className="flex-1 flex flex-col min-h-0 relative group">
                    <h3 className="font-semibold mb-2">Jobs Feed</h3>
                    <div className="flex-1 max-h-[300px] overflow-hidden relative rounded-lg border border-border">
                        <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-card to-transparent z-10"></div>
                        <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-card to-transparent z-10"></div>
                        <div className="animate-scroll-up group-hover:[animation-play-state:paused]">
                            {[...premiumJobs, ...premiumJobs].map((job, index) => (
                                <JobCard key={`${job.id}-${index}`} job={job} />
                            ))}
                        </div>
                    </div>
                </div>

            </CardContent>
            <CardFooter className="mt-auto">
                <div className="w-full relative p-4 rounded-lg text-center bg-muted/50 border border-border overflow-hidden">
                    <div className="absolute inset-0 bg-card/30 backdrop-blur-sm z-10"></div>
                    <div className="relative z-20 flex flex-col items-center gap-2">
                        <p className="font-semibold">Unlock 50+ matched opportunities</p>
                        <Button>
                            <Unlock className="mr-2" /> Upgrade to Premium
                        </Button>
                    </div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full z-0">
                        {premiumJobs.slice(5).map(job => <JobCard key={job.id} job={job} blurred />)}
                    </div>
                </div>
            </CardFooter>
        </Card>
    );
}
