"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';
import { faqs } from '@/data/content';

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="FAQ"
          title="Questions teams often ask before they launch."
          description="Everything is designed to feel polished for clients, investors, and early users."
          align="center"
        />
        <div className="mx-auto mt-12 max-w-3xl space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.question} className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
                <button className="flex w-full items-center justify-between gap-4 text-left" onClick={() => setOpenIndex(isOpen ? -1 : index)}>
                  <span className="text-lg font-medium text-white">{faq.question}</span>
                  <ChevronDown className={`transition ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                      <p className="mt-3 pr-4 text-sm leading-7 text-slate-300">{faq.answer}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
