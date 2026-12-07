"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Send } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Enter a valid email'),
  company: z.string().min(1, 'Company is required'),
  phone: z.string().min(7, 'Phone is required'),
  message: z.string().min(10, 'A short message is required'),
});

type FormValues = z.infer<typeof schema>;

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(data: FormValues) {
    await new Promise((resolve) => setTimeout(resolve, 900));
    setSubmitted(true);
    reset();
  }

  return (
    <section id="contact" className="py-24 sm:py-28">
      <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Let’s build something memorable."
            description="Share your product goals and I’ll help shape the experience around your audience."
          />
          <p className="mt-6 text-slate-300">From launch pages to polished client proposals, the layout is built to be flexible and easy to adapt.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-glow">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm text-slate-300">
              <span className="mb-2 block">Name</span>
              <input {...register('name')} className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 outline-none ring-0" />
              {errors.name ? <p className="mt-2 text-xs text-rose-300">{errors.name.message}</p> : null}
            </label>
            <label className="text-sm text-slate-300">
              <span className="mb-2 block">Email</span>
              <input {...register('email')} className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 outline-none ring-0" />
              {errors.email ? <p className="mt-2 text-xs text-rose-300">{errors.email.message}</p> : null}
            </label>
            <label className="text-sm text-slate-300">
              <span className="mb-2 block">Company</span>
              <input {...register('company')} className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 outline-none ring-0" />
              {errors.company ? <p className="mt-2 text-xs text-rose-300">{errors.company.message}</p> : null}
            </label>
            <label className="text-sm text-slate-300">
              <span className="mb-2 block">Phone</span>
              <input {...register('phone')} className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 outline-none ring-0" />
              {errors.phone ? <p className="mt-2 text-xs text-rose-300">{errors.phone.message}</p> : null}
            </label>
          </div>
          <label className="mt-4 block text-sm text-slate-300">
            <span className="mb-2 block">Message</span>
            <textarea {...register('message')} rows={4} className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 outline-none ring-0" />
            {errors.message ? <p className="mt-2 text-xs text-rose-300">{errors.message.message}</p> : null}
          </label>

          <button type="submit" disabled={isSubmitting} className="mt-6 inline-flex items-center gap-2 rounded-full bg-indigo-500 px-5 py-3 font-semibold text-white transition hover:bg-indigo-400 disabled:opacity-70">
            {isSubmitting ? 'Sending...' : 'Send message'} <Send size={16} />
          </button>
          {submitted ? <p className="mt-4 text-sm text-emerald-300">Thanks! Your message is on its way.</p> : null}
        </form>
      </Container>
    </section>
  );
}
