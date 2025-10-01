'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { userProfile } from '@/lib/mock-data';
import { UpstarLogo } from '@/components/upstar-logo';
import { ArrowRight, HelpCircle, Briefcase, Target } from 'lucide-react';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import Link from 'next/link';

const profileSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  currentRole: z.string().min(2, 'Current role is required'),
  careerSummary: z.string().min(20, 'Please provide a brief summary.'),
  workExperience: z.string().min(20, 'Please describe your work experience.'),
  careerPath: z.string().optional(),
  targetRoles: z.string(),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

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


export default function ProfileConfirmationPage() {
  const router = useRouter();
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: userProfile.name,
      currentRole: userProfile.professionalBackground[0].title,
      careerSummary: userProfile.careerSummary,
      workExperience: userProfile.professionalBackground.map(p => `${p.title} at ${p.company} (${p.duration})`).join('\\n'),
      targetRoles: '',
      careerPath: undefined,
    },
  });

  function onSubmit(data: ProfileFormValues) {
    console.log('Profile confirmed:', data);
    router.push('/dashboard?confetti=true');
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-[#1E125B] to-slate-950 bg-background text-foreground p-4 md:p-6 lg:p-8">
       <header className="w-full py-4 mb-8">
        <div className="container mx-auto flex h-16 items-center justify-between max-w-5xl px-4">
          <Link href="/">
            <UpstarLogo />
          </Link>
        </div>
      </header>


      <main className="container mx-auto max-w-5xl relative">


        {/* Dotted Grid */}
       <div className="absolute inset-0 z-0 overflow-hidden">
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
            
          <div className="absolute w-100 h-100 inset-0 z-0 opacity-100">
            <div className="absolute h-96 w-96 rounded-full bg-primary/50 blur-3xl filter animate-[swirl_20s_ease-in-out_infinite] -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2"></div>
            <div className="absolute h-100 w-80 rounded-full bg-accent/50 blur-3xl filter animate-[swirl_25s_ease-in-out_infinite_reverse] translate-x-1/2 translate-y-1/2 bottom-0 right-0"></div>
            <div className="absolute h-64 w-64 rounded-full bg-primary/30 blur-3xl filter animate-[swirl_30s_ease-in-out_infinite] -translate-y-1/4 top-1/4 right-1/4"></div>
            <div className="absolute h-72 w-72 rounded-full bg-accent/30 blur-3xl filter animate-[swirl_35s_ease-in-out_infinite_reverse] -translate-x-1/2 bottom-1/4 left-1/4"></div>
            
            <div
              className={cn(
                'bg-secondary absolute inset-0 w-full h-full opacity-10',
                'bg-[radial-gradient(hsl(var(--secondary)/0.1)_1px,transparent_1px)]',
                '[background-size:1.5rem_1.5rem]',
                '[mask-image:radial-gradient(ellipse_at_center,black_0%,transparent_70%)]',
                'animate-[spin_40s_linear_infinite]'
              )}
            />
        </div>
        
        
        

        <Card className="glass-morphism relative z-10">
          <CardHeader>
            <CardTitle className="font-headline text-3xl">Confirm Your Profile</CardTitle>
            <p className="text-muted-foreground">
              Review and edit the details extracted by our AI. This information will be used to generate your Skill-Graph.
            </p>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
                  <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Alex Chen" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="currentRole"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Current Role</FormLabel>
                        <FormControl>
                          <Input placeholder="Senior Full Stack Developer" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="careerSummary"
                  render={({ field }) => (
                    <FormItem>
                       <div className="flex items-center gap-2">
                            <FormLabel>AI-Generated Summary</FormLabel>
                            <HelpTooltip content="Our AI creates a professional summary from your resume. You can edit it to better fit your personal brand." />
                        </div>
                      <FormControl>
                        <Textarea rows={4} placeholder="Your career summary..." {...field} />
                      </FormControl>
                      <FormDescription>
                        Feel free to edit this summary to better reflect your profile.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="workExperience"
                  render={({ field }) => (
                    <FormItem>
                        <div className="flex items-center gap-2">
                           <FormLabel>Work Experience & Credentials</FormLabel>
                           <HelpTooltip content="List your past roles, companies, and any certifications you've earned. This helps our AI understand the depth of your experience." />
                        </div>
                      <FormControl>
                        <Textarea rows={6} placeholder="Your work experience..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
                   <FormField
                    control={form.control}
                    name="careerPath"
                    render={({ field }) => (
                      <FormItem>
                         <div className="flex items-center gap-2">
                           <FormLabel>Preferred Career Path</FormLabel>
                           <HelpTooltip content="Selecting a path helps us tailor job matches and insights to your long-term goals. This is a mandatory step." />
                         </div>
                         <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-primary/10 border-primary/50">
                              <Target className="text-primary mr-2" />
                              <SelectValue placeholder="Select a career path" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="technical-leadership">Technical Leadership</SelectItem>
                            <SelectItem value="individual-contributor">Senior Individual Contributor</SelectItem>
                            <SelectItem value="product-management">Product Management</SelectItem>
                            <SelectItem value="devops-architecture">DevOps & Architecture</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormDescription>This is mandatory for generating relevant insights.</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="targetRoles"
                    render={({ field }) => (
                      <FormItem>
                         <div className="flex items-center gap-2">
                           <FormLabel>Target Role(s)</FormLabel>
                           <HelpTooltip content="List the job titles you're aiming for. This helps us find the most relevant job matches for you. (e.g., Engineering Manager, Principal Engineer)" />
                        </div>
                        <FormControl>
                           <div className="relative">
                               <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-primary" />
                               <Input placeholder="e.g., Engineering Manager" {...field} className="pl-10 bg-primary/10 border-primary/50" />
                           </div>
                        </FormControl>
                         <FormDescription>List roles you are aspiring to. (Comma-separated)</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="flex justify-center pt-6">
                  <Button
                    type="submit"
                    size="lg"
                    className="border border-primary bg-transparent text-primary hover:bg-primary hover:text-primary-foreground"
                  >
                    Confirm & Build My Skill-Graph
                    <ArrowRight className="ml-2" />
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>

              
      </main>
    </div>
  );
}
