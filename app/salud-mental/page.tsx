import AlertSection from "@/components/AlertSection";
import CareSection from "@/components/CareSection";
import HelpCallout from "@/components/HelpCallout";
import InfoSection from "@/components/InfoSection";
import MentalHealthHero from "@/components/MentalHealthHero";

export default function SaludMentalPage() {
  return (
    <>
      <MentalHealthHero />
      <InfoSection />
      <AlertSection />
      <CareSection />
      <HelpCallout />
    </>
  );
}
