"use client";

import { motion } from 'framer-motion';
import { BarChart3, Blocks, ShieldCheck, Sparkles, Users, Zap } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';
import { features } from '@/data/content';

const iconMap = {
  Sparkles,
  BarChart3,
  Users,
  Blocks,
  ShieldCheck,
  Zap,
};

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Core features"
          title="Everything you need to make your product feel premium."
          description="Built to support modern SaaS launches with a polished interface and conversion-focused structure."
          align="center"
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.icon as keyof typeof iconMap];
            return (
              <motion.article
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                whileHover={{ y: -6, scale: 1.01 }}
                className="rounded-3xl border border-white/10 bg-slate-900/70 p-8 shadow-glow"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/15 text-indigo-300">
                  <Icon size={22} />
                </div>
                <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{feature.description}</p>
              </motion.article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
