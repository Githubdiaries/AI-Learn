'use client';

import './globals.css';
import { ThemeProvider } from 'next-themes';
import { Toaster } from 'sonner';
import Navbar from '@/components/Navbar';
import Breadcrumb from '@/components/Breadcrumb';

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50 dark:from-zinc-950 dark:via-purple-950 dark:to-yellow-950">
        <ThemeProvider attribute="class">
          <Navbar />
          <Breadcrumb />
          {children}
          <Toaster richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
