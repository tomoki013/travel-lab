'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

export const LabHeader = () => {
  const [time, setTime] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // Clock
    const updateTime = () => {
      const now = new Date();
      setTime(now.toISOString().split('T')[1].split('.')[0] + ' UTC');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);

    // Scroll Handler
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);

    return () => {
      clearInterval(interval);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navLinks = [
    { href: '/', label: 'PROJECTS' },
    { href: '/locations', label: 'LOCATIONS' }, 
    { href: '/about', label: 'ABOUT' },
    { href: 'https://note.com/tomoki_ttttt', label: 'LAB_NOTES', external: true },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
        scrolled 
          ? 'bg-[var(--lab-bg)]/90 backdrop-blur-md border-[var(--lab-grid)] h-16' 
          : 'bg-transparent border-transparent h-20'
      }`}
    >
      <div className="container mx-auto px-6 h-full flex items-center justify-between font-lab-mono">
        {/* Logo / Status */}
        <div className="flex items-center gap-4">
          <Link href="/" className="text-[var(--lab-cyan)] font-bold text-lg tracking-widest hover:opacity-80 transition-opacity">
            TRAVEL_LAB
          </Link>
          <div className="hidden md:flex items-center text-[10px] text-[var(--lab-text-sub)] border-l border-[var(--lab-grid)] pl-4 gap-4">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              SYSTEM: ONLINE
            </span>
            <span>{time}</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm">
          {navLinks.map((link) => (
            <Link 
              key={link.label}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              className={`relative py-2 transition-colors ${
                pathname === link.href 
                  ? 'text-[var(--lab-cyan)]' 
                  : 'text-[var(--lab-text-sub)] hover:text-[var(--lab-text-main)]'
              }`}
            >
              {link.label}
              {pathname === link.href && (
                 <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[var(--lab-cyan)] shadow-[0_0_10px_var(--lab-cyan)]" />
              )}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-[var(--lab-text-main)]"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? '[X]' : '[MENU]'}
        </button>
      </div>

        {/* Mobile Nav Overlay */}
        {menuOpen && (
            <div className="absolute top-16 left-0 w-full bg-[var(--lab-bg)] border-b border-[var(--lab-grid)] p-4 flex flex-col gap-4 md:hidden backdrop-blur-md">
                 {navLinks.map((link) => (
                    <Link 
                    key={link.label}
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    onClick={() => setMenuOpen(false)}
                    className="text-[var(--lab-text-main)] hover:text-[var(--lab-cyan)] py-2 border-b border-[var(--lab-grid)] last:border-0"
                    >
                    &gt; {link.label}
                    </Link>
                ))}
            </div>
        )}
    </header>
  );
};
