import { Container } from '@/components/ui/container';
import { logos } from '@/data/content';

export function TrustedCompanies() {
  return (
    <section className="border-y border-white/10 bg-slate-900/60 py-8">
      <Container>
        <p className="text-center text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">Trusted by teams building the next big thing</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 sm:gap-8">
          {logos.map((logo) => (
            <div key={logo} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-300">
              {logo}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
