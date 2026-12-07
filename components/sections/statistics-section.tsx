"use client";

import { motion } from 'framer-motion';
import { Container } from '@/components/ui/container';
import { stats } from '@/data/content';

export function StatisticsSection() {
  return (
    <section className="py-20">
      <Container className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-indigo-500/15 via-slate-900 to-cyan-500/10 p-10">
        <div className="grid gap-8 md:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.05 }}
              className="text-center"
            >
              <p className="text-4xl font-semibold text-white">{stat.value}</p>
              <p className="mt-2 text-sm uppercase tracking-[0.3em] text-slate-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
