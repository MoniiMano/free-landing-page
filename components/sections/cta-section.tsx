import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';

export function CTASection() {
  return (
    <section className="py-20">
      <Container>
        <div className="rounded-[2rem] border border-indigo-400/20 bg-gradient-to-r from-indigo-500/20 to-cyan-500/10 p-10 text-center shadow-glow sm:p-14">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-indigo-200">Ready to launch</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Turn your next product idea into a polished online experience.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-300">Use this project as a strong portfolio piece or as the starting point for a client-ready website.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="#contact" variant="primary" className="gap-2">
              Start your project <ArrowRight size={16} />
            </Button>
            <Button href="#pricing" variant="secondary">
              Explore pricing
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
