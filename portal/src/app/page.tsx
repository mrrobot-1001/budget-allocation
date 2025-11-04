import { HeroSection } from "@/components/landing/hero-section";
import { AboutSection } from "@/components/landing/about-section";
import { StatsSection } from "@/components/landing/stats-section";
import { DepartmentsPreview } from "@/components/landing/departments-preview";
import { EventsPreview } from "@/components/landing/events-preview";
import { AnnouncementsPreview } from "@/components/landing/announcements-preview";

export default function Home() {
  return (
    <div className="space-y-24 pb-24">
      <HeroSection />
      <AboutSection />
      <StatsSection />
      <DepartmentsPreview />
      <EventsPreview />
      <AnnouncementsPreview />
    </div>
  );
}
