'use client';

import { useState } from 'react';
import { useTheme } from 'next-themes';
import { Moon, Sun, Menu, X, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import useStore from '@/store/useStore';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

const Navbar = () => {
  const { theme, setTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { currentUser, logout } = useStore();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    localStorage.removeItem('authToken');
    router.push('/login');
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-400 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo and Brand */}
          <div className="flex items-center gap-3">
            <div className="relative h-12 w-12">
              <Image
                src="https://customer-assets.emergentagent.com/job_ab0c9bb7-6330-4228-ab90-0bbdb769b3d1/artifacts/zsb83uho_WhatsApp%20Image%202026-02-22%20at%2019.48.02.jpeg"
                alt="GrammaChu"
                fill
                className="rounded-full object-cover border-2 border-white shadow-lg"
              />
            </div>
            <div className="flex flex-col">
              <h1 className="text-xl font-bold text-white drop-shadow-lg">GrammarPal</h1>
              <p className="text-xs text-white/90">with GrammaChu</p>
            </div>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            {currentUser && (
              <span className="text-sm font-medium text-white">
                Hello, {currentUser.name}!
              </span>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="text-white hover:bg-white/20"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
            {currentUser && (
              <Button
                variant="ghost"
                onClick={handleLogout}
                className="text-white hover:bg-white/20"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {currentUser && (
              <div className="text-sm font-medium text-white px-2 py-1">
                Hello, {currentUser.name}!
              </div>
            )}
            <Button
              variant="ghost"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="w-full justify-start text-white hover:bg-white/20"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4 mr-2" /> : <Moon className="h-4 w-4 mr-2" />}
              {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </Button>
            {currentUser && (
              <Button
                variant="ghost"
                onClick={handleLogout}
                className="w-full justify-start text-white hover:bg-white/20"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;