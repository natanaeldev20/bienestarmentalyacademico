"use client";

import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import Image from "next/image";
import EmotionSection from "@/components/EmotionSection";
import MentalHealthSection from "@/components/MentalSection";
import CardSection from "@/components/CardSection";
import PerformanceSection from "@/components/PerformanceSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <CardSection />
      <MentalHealthSection />
      <EmotionSection />
      <PerformanceSection />
    </>
  );
}
