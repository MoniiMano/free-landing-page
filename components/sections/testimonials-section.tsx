"use client";

import { motion } from 'framer-motion';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';
import { testimonials } from '@/data/content';

export function TestimonialsSection() {
  return (
    <section className="py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Testimonials"
          title="Loved by modern teams shipping fast."
          description="A premium experience that balances product storytelling with social proof."
          align="center"
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.blockquote
              key={item.author}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: index * 0.08 }}
              className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8"
            >
              <p className="text-lg leading-8 text-slate-200">“{item.quote}”</p>
              <footer className="mt-6">
                <p className="font-semibold text-white">{item.author}</p>
                <p className="text-sm text-slate-400">{item.role}</p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </Container>
    </section>
  );
}
