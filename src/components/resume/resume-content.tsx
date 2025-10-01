
'use client';

import { MapPin, Mail, Linkedin, Phone } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { useTheme } from '@/context/theme-context';
import { cn } from '@/lib/utils';

const ResumeSection = ({ title, children, delay }: { title: string, children: React.ReactNode, delay: string }) => (
  <section className={`mb-8 animate-fade-in-up ${delay}`}>
    <h2 className="text-lg sm:text-xl font-bold uppercase tracking-widest text-primary mb-4 pb-2 border-b-2 border-primary/30">
      {title}
    </h2>
    <div className="space-y-6">
      {children}
    </div>
  </section>
);

const ExperienceItem = ({ role, company, location, duration, details }: { role: string, company: string, location: string, duration: string, details: string[] }) => (
  <div>
    <div className="flex flex-col sm:flex-row justify-between sm:items-baseline">
      <h3 className="text-base sm:text-lg font-semibold text-foreground">
        {role} | <span className="font-medium text-muted-foreground">{company}</span>
      </h3>
      <div className="text-xs sm:text-sm text-muted-foreground mt-1 sm:mt-0">
        <span className="font-medium">{location}</span> | {duration}
      </div>
    </div>
    <ul className="mt-2 list-disc list-outside ml-4 text-muted-foreground space-y-1 text-sm sm:text-base">
      {details.map((detail, index) => (
        <li key={index}>{detail}</li>
      ))}
    </ul>
  </div>
);


export function ResumeContent({ user }: { user: any }) {
  const { theme } = useTheme();
  const allSkills = [...user.topSkills.map((s: any) => s.name), 'Agile', 'Data Synthesis', 'Design Thinking'];
  const fieldsOfInterest = ['Social Impact', 'Social Entrepreneurship', 'Circular Economy', 'Digitization', 'Startups'];

  return (
    <div className={cn(
      "max-w-4xl mx-auto shadow-2xl rounded-xl p-4 sm:p-6 lg:p-10 print:shadow-none print:rounded-none print:p-0",
      theme === 'light' ? 'bg-white' : 'bg-card'
    )}>
      <header className="text-center mb-8 sm:mb-10 animate-fade-in-up">
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">{user.name}</h1>
        <div className="mt-4 flex flex-col items-center gap-2 text-muted-foreground text-xs sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6 sm:text-base">
          <div className="flex items-center gap-2">
            <MapPin size={16} />
            <span>{user.contact.location}</span>
          </div>
          <a href={`mailto:${user.contact.email}`} className="flex items-center gap-2 hover:text-primary">
            <Mail size={16} />
            <span>{user.contact.email}</span>
          </a>
           <a href={`tel:${user.contact.phone}`} className="flex items-center gap-2 hover:text-primary">
            <Phone size={16} />
            <span>{user.contact.phone}</span>
          </a>
          <a href={user.contact.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary">
            <Linkedin size={16} />
            <span>linkedin.com/in/alexdoe</span>
          </a>
        </div>
      </header>
      
      <ResumeSection title="Summary" delay="animation-delay-200">
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
         {user.careerSummary}
        </p>
      </ResumeSection>

      <ResumeSection title="Experience" delay="animation-delay-300">
         <ExperienceItem 
          role="Senior Full Stack Developer"
          company="TechCorp"
          location="Dubai, UAE"
          duration="2020 - Present"
          details={[
            "Led development of scalable microservices, improving system performance by 30%.",
            "Mentored junior developers, fostering a culture of growth and high-quality code.",
            "Applied Agile methodologies to iterate on features and improve product delivery cycles."
          ]}
        />
         <ExperienceItem 
          role="Software Engineer"
          company="Innovate LLC"
          location="Dubai, UAE"
          duration="2017 - 2020"
          details={[
            "Developed and maintained full-stack features for a high-traffic e-commerce platform.",
            "Collaborated with cross-functional teams to define and ship new product features.",
             "Wrote copy for over 100 social media posts and co-created 3 client presentation decks."
          ]}
        />
      </ResumeSection>

      <ResumeSection title="Projects" delay="animation-delay-400">
        <ExperienceItem 
          role="AI-Powered Skill Graph Platform"
          company="Personal Project"
          location="Remote"
          duration="2023"
          details={[
            "Designed and built a full-stack application to visualize career progression using AI.",
            "Integrated with Genkit for AI-driven insights and skill extraction from resumes."
          ]}
        />
      </ResumeSection>

      <ResumeSection title="Education" delay="animation-delay-500">
         <ExperienceItem 
          role="Bachelor of Science in Computer Science"
          company="University of Global Tech"
          location="Online"
          duration="2013 - 2017"
          details={[]}
        />
      </ResumeSection>

      <ResumeSection title="Certification" delay="animation-delay-600">
        <ExperienceItem 
          role="AWS Certified Developer - Associate"
          company="Amazon Web Services"
          location="Online"
          duration="Issued 2021"
          details={[]}
        />
      </ResumeSection>

      <ResumeSection title="Skills" delay="animation-delay-700">
        <div>
          <h3 className="font-semibold text-card-foreground mb-2">Technical & Soft Skills:</h3>
          <div className="flex flex-wrap gap-2">
            {allSkills.map(skill => (
              <Badge key={skill} variant="secondary" className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20">{skill}</Badge>
            ))}
          </div>
        </div>
         <div>
          <h3 className="font-semibold text-card-foreground mb-2 mt-4">Field of Interest:</h3>
          <div className="flex flex-wrap gap-2">
            {fieldsOfInterest.map(field => (
              <Badge key={field} variant="secondary" className="bg-accent/10 text-accent border-accent/20 hover:bg-accent/20">{field}</Badge>
            ))}
          </div>
        </div>
      </ResumeSection>

    </div>
  );
}
