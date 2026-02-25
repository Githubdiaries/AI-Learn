'use client';

import { ChevronRight, Home } from 'lucide-react';
import Link from 'next/link';
import useStore from '@/store/useStore';

const Breadcrumb = () => {
  const { selectedClass, selectedTopic } = useStore();

  const crumbs = [
    { label: 'Home', href: '/dashboard', show: true },
    { label: `Class ${selectedClass}`, href: '/classes', show: selectedClass },
    { label: selectedTopic, href: '/topics', show: selectedTopic }
  ].filter(crumb => crumb.show);

  if (crumbs.length <= 1) return null;

  return (
    <div className="bg-background/50 backdrop-blur-sm border-b">
      <div className="container mx-auto px-4 py-3">
        <nav className="flex items-center gap-2 text-sm flex-wrap">
          {crumbs.map((crumb, index) => (
            <div key={crumb.label} className="flex items-center gap-2">
              {index === 0 && <Home className="h-4 w-4" />}
              <Link
                href={crumb.href}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {crumb.label}
              </Link>
              {index < crumbs.length - 1 && (
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              )}
            </div>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default Breadcrumb;