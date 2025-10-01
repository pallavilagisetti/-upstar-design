
import Link from "next/link";
import { UpstarLogo } from "@/components/upstar-logo";
import { Separator } from "@/components/ui/separator";

const XIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/>
    </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
    </svg>
);

const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-3 7h-1.924c-.615 0-1.076.252-1.076.888v1.112h3l-.238 2h-2.762v8h-3v-8h-2v-2h2v-1.677c0-2.022.992-3.323 3.51-3.323h1.49v2z"/>
    </svg>
);

export function Footer() {
  return (
    <footer className="w-full py-8 solid-panel mt-16">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div className="flex flex-col gap-4 items-start">
            <UpstarLogo />
            <p className="text-muted-foreground text-sm">
              AI-Powered Career Co-Pilot
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold text-white">Company</h4>
            <Link href="#" className="text-muted-foreground hover:text-primary text-sm">About Us</Link>
            <Link href="#" className="text-muted-foreground hover:text-primary text-sm">Careers</Link>
            <Link href="#" className="text-muted-foreground hover:text-primary text-sm">Contact</Link>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold text-white">Resources</h4>
            <Link href="#" className="text-muted-foreground hover:text-primary text-sm">Blog</Link>
            <Link href="#" className="text-muted-foreground hover:text-primary text-sm">Help Center</Link>
            <Link href="#" className="text-muted-foreground hover:text-primary text-sm">Privacy Policy</Link>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold text-white">Follow Us</h4>
            <div className="flex gap-4">
              <Link href="#" className="text-muted-foreground hover:text-primary"><XIcon className="h-5 w-5" /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary"><LinkedinIcon className="h-5 w-5" /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary"><FacebookIcon className="h-5 w-5" /></Link>
            </div>
          </div>
        </div>
        <Separator className="bg-border/50 my-8" />
        <div className="flex flex-col sm:flex-row justify-between items-center text-center sm:text-left">
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} UpStar. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
