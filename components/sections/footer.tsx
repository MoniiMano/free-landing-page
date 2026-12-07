import Link from 'next/link';
import { Container } from '@/components/ui/container';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/90 py-10">
      <Container className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-lg font-semibold text-white">SaaSFlow</p>
          <p className="mt-2 text-sm text-slate-400">Modern landing pages for ambitious SaaS brands.</p>
        </div>
        <div className="flex flex-wrap gap-6 text-sm text-slate-400">
          <Link href="#features" className="transition hover:text-white">Product</Link>
          <Link href="#pricing" className="transition hover:text-white">Pricing</Link>
          <Link href="#faq" className="transition hover:text-white">FAQ</Link>
          <Link href="#contact" className="transition hover:text-white">Contact</Link>
        </div>
      </Container>
    </footer>
  );
}
