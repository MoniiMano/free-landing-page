import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/container';

export function NewsletterSection() {
  return (
    <section className="pb-24">
      <Container className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 sm:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-indigo-300">Newsletter</p>
            <h2 className="mt-3 text-2xl font-semibold text-white">Get the latest launch ideas and product inspiration.</h2>
          </div>
          <form className="flex flex-col gap-3 sm:flex-row">
            <input type="email" placeholder="Enter your email" className="w-full rounded-full border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white sm:min-w-[280px]" />
            <button className="inline-flex items-center justify-center gap-2 rounded-full bg-indigo-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400">
              Subscribe <ArrowRight size={16} />
            </button>
          </form>
        </div>
      </Container>
    </section>
  );
}
