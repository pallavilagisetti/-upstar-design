import { Code, BrainCircuit, Users } from "lucide-react";

export const userProfile = {
  name: "Alex Chen",
  careerSummary:
    "Versatile full-stack developer with exceptional backend architecture skills and emerging frontend capabilities. Strong problem-solving mindset with leadership potential.",
  topSkills: [
    { name: "Backend Development", icon: "Code" },
    { name: "System Architecture", icon: "BrainCircuit" },
    { name: "Team Leadership", icon: "Users" },
  ],
  experienceYears: 7,
  professionalBackground: [
    { type: 'work', title: "Senior Full Stack Developer", company: "TechCorp", duration: "2020 - Present" },
    { type: 'work', title: "Software Engineer", company: "Innovate LLC", duration: "2017 - 2020" },
    { type: 'cert', title: "AWS Certified Developer", company: "Amazon Web Services", duration: "Issued 2021" },
  ],
  contact: {
    location: "Dubai, UAE",
    email: "alex.doe@example.com",
    linkedin: "https://linkedin.com/in/alexdoe",
    phone: "+971 50 123 4567",
  },
  scores: {
    profile: 85,
    roleFit: 78,
  },
  skillDistribution: [
    { name: 'Backend', value: 90 },
    { name: 'Frontend', value: 70 },
    { name: 'DevOps', value: 65 },
    { name: 'Soft Skills', value: 85 },
    { name: 'System Architecture', value: 80 },
    { name: 'Team Leadership', value: 75 },
    { name: 'Projects', value: 88 },
    { name: 'Certs', value: 92 },
  ],
  badge: { name: 'Top Star', tier: 3 }
};

export const opponentProfile = {
  name: "Maria Garcia",
  professionalBackground: [ { title: "Lead Frontend Engineer" } ],
  scores: {
    profile: 82,
  },
  skillDistribution: [
    { name: 'Backend', value: 75 },
    { name: 'Frontend', value: 92 },
    { name: 'DevOps', value: 70 },
    { name: 'Soft Skills', value: 88 },
    { name: 'System Architecture', value: 72 },
    { name: 'Team Leadership', value: 80 },
    { name: 'Projects', value: 85 },
    { name: 'Certs', value: 70 },
  ],
  experienceYears: 8,
  badge: { name: 'Rising Star', tier: 2 },
  avatar: '/opponent-profile.jpg'
};


export const jobMatches = [
  {
    id: 1,
    title: "Senior Backend Engineer",
    company: "Innovatech",
    logoUrl: "/placeholder-logo-1.svg",
    location: "Riyadh, Saudi Arabia",
    matchQuality: 92,
  },
  {
    id: 2,
    title: "Full-Stack Developer (React/Node)",
    company: "Dev Solutions",
    logoUrl: "/placeholder-logo-2.svg",
    location: "Singapore",
    matchQuality: 88,
  },
  {
    id: 3,
    title: "Lead Software Architect",
    company: "CloudScape",
    logoUrl: "/placeholder-logo-3.svg",
    location: "Dubai, UAE",
    matchQuality: 85,
  },
  {
    id: 4,
    title: "Node.js Developer",
    company: "NextGen Systems",
    logoUrl: "/placeholder-logo-4.svg",
    location: "Kuala Lumpur, Malaysia",
    matchQuality: 81,
  },
  {
    id: 5,
    title: "Engineering Manager",
    company: "BuildIt",
    logoUrl: "/placeholder-logo-5.svg",
    location: "Riyadh, Saudi Arabia",
    matchQuality: 79,
  },
  // Blurred jobs
  {
    id: 6,
    title: "Tech Lead",
    company: "Future Forward",
    logoUrl: "/placeholder-logo-1.svg",
    location: "Singapore",
    matchQuality: 78,
  },
  {
    id: 7,
    title: "Senior DevOps Engineer",
    company: "ScaleFast",
    logoUrl: "/placeholder-logo-2.svg",
    location: "Dubai, UAE",
    matchQuality: 77,
  },
];
