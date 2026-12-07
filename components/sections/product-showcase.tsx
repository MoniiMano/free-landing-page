"use client";

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';

export function ProductShowcase() {
  return (
    <section id="product" className="py-24 sm:py-28">
      <Container className="grid items-center gap-12 rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 lg:grid-cols-[0.95fr_1.05fr] lg:p-12">
        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }}>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-indigo-300">Product showcase</p>
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Designed for clarity, built for momentum.</h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            The layout balances storytelling, social proof, and conversion-friendly calls to action so your product feels instantly credible.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-slate-300">
            <li>• Modular founder-friendly sections</li>
            <li>• Scroll-friendly animations and transitions</li>
            <li>• Clean, reusable components ready for custom branding</li>
          </ul>
          <Button href="#contact" variant="primary" className="mt-8 gap-2">
            Get started <ArrowRight size={16} />
          </Button>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }}>
          <Image
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80"
            alt="SaaS dashboard interface"
            width={1200}
            height={900}
            className="h-[420px] w-full rounded-[1.5rem] object-cover"
          />
        </motion.div>
      </Container>
    </section>
  );
}
