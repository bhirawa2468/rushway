import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { HeroSection } from "@/components/site/hero-section";
import { WorkSection } from "@/components/site/work-section";
import { StudioSection } from "@/components/site/studio-section";
import { ApproachSection } from "@/components/site/approach-section";
import { ExpertiseSection } from "@/components/site/expertise-section";
import { ConvictionsSection } from "@/components/site/convictions-section";
import { NotesSection } from "@/components/site/notes-section";
import { ContactSection } from "@/components/site/contact-section";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-background">
      {/* Cosmic backdrop: faint starfield across the whole page */}
      <div className="pointer-events-none fixed inset-0 -z-20 bg-stars opacity-40" />
      <div className="pointer-events-none fixed inset-0 -z-20 bg-nebula opacity-50" />
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <WorkSection />
        <StudioSection />
        <ApproachSection />
        <ExpertiseSection />
        <ConvictionsSection />
        <NotesSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
