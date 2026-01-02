"use client";

import { useIsMobile } from "@/hooks/useMediaQuery";
import { ANIMATION_DELAYS } from "@/constants/animations";
import { BackgroundElements } from "./BackgroundElements";
import { FlyingBirds } from "./FlyingBirds";
import { ScrollIndicator } from "./ScrollIndicator";
import Navbar from "../../components/ui/navbar";
import ContentBox from "./content/ContentBox";

const HeroContainer = () => {
  const isMobile = useIsMobile();
  const flyingBirdsDelay = isMobile
    ? ANIMATION_DELAYS.mobile.flyingBirds
    : ANIMATION_DELAYS.desktop.flyingBirds;

  return (
    <div className="w-screen h-screen custom-hero-gradient pt-4 md:pt-10 relative font-general-sans overflow-hidden">
      <BackgroundElements />

      <div className="relative z-50">
        <Navbar />
        <div className="w-full md:h-fit h-[80vh] md:block flex items-center justify-center">
          <ContentBox />
        </div>
      </div>

      <ScrollIndicator />
      <FlyingBirds delay={flyingBirdsDelay} />
    </div>
  );
};

export default HeroContainer;
