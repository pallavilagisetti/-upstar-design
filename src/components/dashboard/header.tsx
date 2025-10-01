
"use client"

import Link from "next/link";
import { usePathname } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { UpstarLogo } from "@/components/upstar-logo";
import { Button } from "@/components/ui/button";
import { LogOut, Upload, LayoutDashboard, Moon, Sun, ShieldCheck } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useTheme } from '@/context/theme-context';
import { useAuthOptional } from '@/context/auth-context';

export function Header() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const showDashboardLink = pathname.startsWith('/jobs') || pathname.startsWith('/resume');
  const auth = useAuthOptional();
  const canSeeAdmin = !!auth?.can?.('users:view');

  return (
    <header className="w-full py-4 solid-panel mb-8 print:hidden">
      <div className="container mx-auto flex h-16 items-center justify-between max-w-7xl px-4">
        <Link href="/" className="flex items-center gap-2">
          <UpstarLogo />
        </Link>
        
        <div className="flex items-center gap-4">
          {showDashboardLink && (
             <Button asChild variant="ghost" className="hidden sm:inline-flex hover:bg-white/10 hover:text-white">
                <Link href="/dashboard">
                    <LayoutDashboard className="mr-2" />
                    Back to Dashboard
                </Link>
            </Button>
          )}

          <Sheet>
            <SheetTrigger asChild>
              <Avatar className="cursor-pointer h-12 w-12">
                <AvatarImage src="/profile.jpg" alt="Alex Doe" />
                <AvatarFallback>AD</AvatarFallback>
              </Avatar>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader className="mb-8">
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-4">
                 <div className="flex items-center space-x-2">
                    <Sun className="h-5 w-5" />
                    <Switch
                        id="theme-toggle"
                        checked={theme === 'dark'}
                        onCheckedChange={toggleTheme}
                    />
                    <Moon className="h-5 w-5" />
                    <Label htmlFor="theme-toggle" className="text-sm font-medium">Dark Mode</Label>
                </div>
                {showDashboardLink && (
                  <Button asChild variant="outline" className="w-full justify-start">
                    <Link href="/dashboard">
                        <LayoutDashboard className="mr-2 h-4 w-4" />
                        Back to Dashboard
                    </Link>
                  </Button>
                )}
                 <Button asChild variant="outline" className="w-full justify-start">
                  <Link href="/resume">
                    <Upload className="mr-2 h-4 w-4" />
                    Export Profile
                  </Link>
                </Button>
                {canSeeAdmin && (
                  <Button asChild variant="outline" className="w-full justify-start">
                    <Link href="/admin">
                      <ShieldCheck className="mr-2 h-4 w-4" />
                      Admin
                    </Link>
                  </Button>
                )}
                <Button variant="outline" className="w-full justify-start">
                   <LogOut className="mr-2 h-4 w-4" />
                  Sign Out
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>

      </div>
    </header>
  );
}
