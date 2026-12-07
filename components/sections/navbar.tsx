"use client";

import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';

const links = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <Container className="py-4">
        <nav className="flex items-center justify-between rounded-full border border-white/10 bg-slate-900/80 px-4 py-3 shadow-glow">
          <Link href="#" className="flex items-center gap-3 text-base font-semibold text-white">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500/20 text-indigo-300">S</span>
            SaaSFlow
          </Link>
          <div className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm text-slate-300 transition hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
          <div className="hidden md:block">
            <Button href="#contact" variant="primary">
              Book demo
            </Button>
          </div>
          <button className="rounded-full p-2 text-slate-200 md:hidden" onClick={() => setOpen((prev) => !prev)} aria-label="Toggle navigation">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        {open ? (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mt-3 flex flex-col gap-3 rounded-2xl border border-white/10 bg-slate-900/90 p-4 md:hidden">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm text-slate-300" onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
            <Button href="#contact" variant="primary" className="w-full" onClick={() => setOpen(false)}>
              Book demo
            </Button>
          </motion.div>
        ) : null}
      </Container>
    </header>
  );
}
