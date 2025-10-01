
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Fragment } from 'react';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Breadcrumbs() {
  const pathname = usePathname();
  // Don't show on dashboard root
  if (pathname === '/dashboard') return null;

  // Derive breadcrumbs from path
  const segments = pathname.split('/').filter(Boolean);
  const pageTitle = segments.length > 0 ? segments[segments.length-1] : '';

  // Capitalize first letter
  const capitalizedTitle = pageTitle.charAt(0).toUpperCase() + pageTitle.slice(1);

  return (
    <nav aria-label="Breadcrumb" className="py-4">
      <ol className="flex items-center gap-2 text-sm text-muted-foreground">
        <li>
          <Link href="/dashboard" className="hover:text-primary transition-colors">
            Dashboard
          </Link>
        </li>
        <li className="flex items-center gap-2">
            <ChevronRight size={16} />
            <span className="font-semibold text-foreground">{capitalizedTitle}</span>
        </li>
      </ol>
    </nav>
  );
}
