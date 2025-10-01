import { InteractiveSidebar } from "@/components/resume/interactive-sidebar";
import { ResumeContent } from "@/components/resume/resume-content";
import { userProfile } from "@/lib/mock-data";

export default function Page() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        <div className="lg:col-span-2">
            <ResumeContent user={userProfile} />
        </div>
        <div className="lg:col-span-1 lg:sticky top-28 print:hidden">
            <InteractiveSidebar user={userProfile} />
        </div>
    </div>
  );
}
