import Header from '@/components/Header';
import Hero from '@/components/Hero';
import MissionBand from '@/components/MissionBand';
import BusinessesSection from '@/components/BusinessesSection';
import LetterFeature from '@/components/LetterFeature';
import InsightsGrid from '@/components/InsightsGrid';
import GlobalPresence from '@/components/GlobalPresence';
import CareersBand from '@/components/CareersBand';
import SiteFooter from '@/components/SiteFooter';
import ScrollReveal from '@/components/ScrollReveal';

export default function Home() {
  return (
    <>
      <ScrollReveal />
      <Header />
      <main>
        <Hero />
        <MissionBand />
        <BusinessesSection />
        <LetterFeature />
        <InsightsGrid />
        <GlobalPresence />
        <CareersBand />
      </main>
      <SiteFooter />
    </>
  );
}
