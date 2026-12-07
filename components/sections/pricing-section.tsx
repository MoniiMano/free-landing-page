"use client";

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';
import { Button } from '@/components/ui/button';
import { pricing } from '@/data/content';

export function PricingSection() {
  return (
    <section id="pricing" className="py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Pricing"
          title="Flexible plans that scale with your team."
          description="Choose a simple entry point or a fully featured growth plan for your next launch."
          align="center"
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {pricing.map((plan) => (
            <motion.div
              key={plan.name}
              whileHover={{ y: -6, scale: 1.01 }}
              className={`rounded-[2rem] border p-8 ${plan.highlighted ? 'border-indigo-400/40 bg-indigo-500/10 shadow-glow' : 'border-white/10 bg-slate-900/70'}`}
            >
              {plan.highlighted ? <span className="rounded-full bg-indigo-500 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-white">Most popular</span> : null}
              <h3 className="mt-6 text-2xl font-semibold text-white">{plan.name}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{plan.description}</p>
              <div className="mt-8 flex items-end gap-1">
                <span className="text-4xl font-semibold text-white">{plan.price}</span>
                {plan.price !== 'Custom' ? <span className="pb-1 text-sm text-slate-400">/month</span> : null}
              </div>
              <ul className="mt-8 space-y-3 text-sm text-slate-300">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <Check size={16} className="text-indigo-300" /> {feature}
                  </li>
                ))}
              </ul>
              <Button href="#contact" variant={plan.highlighted ? 'primary' : 'secondary'} className="mt-8 w-full">
                Choose {plan.name}
              </Button>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
