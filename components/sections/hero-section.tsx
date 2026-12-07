"use client";

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowRight, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(99,102,241,0.35),_transparent_30%)]" />
      <Container className="grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className="mb-4 inline-flex rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-sm font-medium text-indigo-200">
            Launch better customer journeys
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Modern growth tools for ambitious SaaS teams.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            SaaSFlow helps startups design, automate, and scale polished onboarding experiences that feel premium from day one.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#pricing" variant="primary" className="gap-2">
              Start free <ArrowRight size={16} />
            </Button>
            <Button href="#product" variant="secondary" className="gap-2">
              <Play size={16} /> Watch preview
            </Button>
          </div>
          <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-400">
            <span>✓ SEO ready</span>
            <span>✓ Built for conversion</span>
            <span>✓ Fully responsive</span>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="relative">
          <div className="absolute inset-0 -z-10 rounded-[2rem] bg-gradient-to-br from-indigo-500/30 to-cyan-400/20 blur-3xl" />
          <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/90 p-3 shadow-glow">
            <Image
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80"
              alt="Team collaborating on a dashboard"
              width={1200}
              height={900}
              className="h-[420px] w-full rounded-[1.5rem] object-cover"
            />
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
