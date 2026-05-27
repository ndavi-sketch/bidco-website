'use client';
import Link from 'next/link';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

export function Navbar() {
  const { setTheme, resolvedTheme } = useTheme();
  const links = ['about', 'products', 'sustainability', 'careers', 'contact'];
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/80 backdrop-blur dark:border-white/10 dark:bg-bidco-charcoal/80">
      <nav className="container-x flex h-16 items-center justify-between">
        <Link href="/" className="font-bold text-bidco-green dark:text-bidco-gold">Bidco Industry</Link>
        <div className="hidden gap-6 md:flex">{links.map((l) => <Link key={l} href={`/${l}`} className="capitalize hover:text-bidco-green">{l}</Link>)}</div>
        <button aria-label="Toggle theme" onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}>
          {resolvedTheme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </nav>
    </header>
  );
}
