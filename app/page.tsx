import { Navbar } from '@/components/sections/navbar';
import { HeroSection } from '@/components/sections/hero-section';
import { TrustedCompanies } from '@/components/sections/trusted-companies';
import { FeaturesSection } from '@/components/sections/features-section';
import { ProductShowcase } from '@/components/sections/product-showcase';
import { StatisticsSection } from '@/components/sections/statistics-section';
import { PricingSection } from '@/components/sections/pricing-section';
import { TestimonialsSection } from '@/components/sections/testimonials-section';
import { FAQSection } from '@/components/sections/faq-section';
import { CTASection } from '@/components/sections/cta-section';
import { ContactSection } from '@/components/sections/contact-section';
import { NewsletterSection } from '@/components/sections/newsletter-section';
import { Footer } from '@/components/sections/footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-transparent text-slate-100">
      <Navbar />
      <HeroSection />
      <TrustedCompanies />
      <FeaturesSection />
      <ProductShowcase />
      <StatisticsSection />
      <PricingSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
      <ContactSection />
      <NewsletterSection />
      <Footer />
    </main>
  );
}
