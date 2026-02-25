'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import useStore from '@/store/useStore';

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();
  const { currentUser, logout } = useStore();
  const hide = pathname === '/login';
  if (hide) return null;

  return (
    <header className="spark-bg sticky top-0 z-40 text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/dashboard" className="flex items-center gap-2 font-bold">
          <img className="h-9 w-9 rounded-full" src="https://customer-assets.emergentagent.com/job_ab0c9bb7-6330-4228-ab90-0bbdb769b3d1/artifacts/zsb83uho_WhatsApp%20Image%202026-02-22%20at%2019.48.02.jpeg" alt="logo" />
          <span>GrammarPal</span>
        </Link>
        <div className="flex items-center gap-2 text-sm">
          {currentUser && <span>Hello, {currentUser.name}</span>}
          <button className="rounded bg-white/20 px-2 py-1" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>🌓</button>
          {currentUser && <button className="rounded bg-white/20 px-2 py-1" onClick={() => { logout(); localStorage.removeItem('authToken'); router.push('/login'); }}>Logout</button>}
        </div>
      </div>
    </header>
  );
}
