import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Services } from "@/components/services";
import { Portfolio } from "@/components/portfolio";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { Navigation } from "@/components/navigation";
import { CursorGlow } from "@/components/cursor-glow";

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative">
      {/* Blueprint grid pattern spanning entire page */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808030_1px,transparent_1px),linear-gradient(to_bottom,#80808030_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      <CursorGlow />

      <div className="relative z-10">
        <Navigation />
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <ContactSection />
        <Footer />
      </div>
    </main>
  );
}
