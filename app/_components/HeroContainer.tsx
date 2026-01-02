"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import ContentBox from "./ContentBox";
import Navbar from "./Navbar";

type Props = {};

const HeroContainer = (props: Props) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 768px)");
    setIsMobile(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mediaQuery.addEventListener("change", handleChange);

    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const birdDelay = isMobile ? 1 : 2.2;

  return (
    <div className="w-screen h-screen custom-hero-gradient pt-4 md:pt-10 relative font-general-sans overflow-hidden">
      <div className="bg-white opacity-70 blur-3xl w-60 h-60 md:w-110 md:h-110 rounded-full absolute -top-30 md:-top-55 left-[-10%] md:left-[-4%]"></div>

      <div className="relative z-50">
        <Navbar />

        <div className="w-full md:h-fit h-[80vh] md:block flex items-center justify-center">
          <ContentBox />
        </div>
      </div>

      <div className="hidden md:flex flex-col z-30 items-center gap-2 fixed left-[50%] translate-x-[-50%] bottom-18.5">
        <p className="text-lg text-custom-black font-medium leading-[130%]">
          Scroll to learn more
        </p>
        <Image
          src={"/assets/arrDownIcon.svg"}
          width={32}
          height={32}
          alt="scroll down icon"
        />
      </div>

      {/* Birds Layer - Animates second with delay */}
      <motion.div
        initial={{ y: 200, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          type: "spring",
          stiffness: 90,
          damping: 20,
          mass: 1,
          delay: 0.4,
        }}
        className="max-w-375 w-[90%] md:w-[70%] z-20 h-auto left-[50%] translate-x-[-50%] fixed bottom-8 md:bottom-15 md:block hidden"
      >
        <Image
          src={"/assets/bg-birds-layer-2.png"}
          width={2800}
          height={1600}
          alt="birds layer"
          className="w-full h-auto"
        />
      </motion.div>

      {/* Clouds Layer - Animates first */}
      <motion.div
        initial={{ y: 300, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          type: "spring",
          stiffness: 80,
          damping: 25,
          mass: 1.2,
        }}
        className="w-full h-auto z-10 fixed bottom-0 md:bottom-[-38%]"
        // className="w-full h-auto z-10 fixed bottom-[-50%] md:bottom-[-38%]"
      >
        <Image
          src={"/assets/bg-clouds-layer-1.png"}
          width={4000}
          height={2000}
          alt="clouds layer"
          className="w-full h-auto"
        />
      </motion.div>

      {/* Flying Bird 1 - Left to Right */}
      <motion.div
        initial={{ x: 0, y: 0 }}
        animate={{ x: "calc(100vw + 100%)", y: "-20vh" }}
        transition={{
          duration: 3,
          ease: "easeInOut",
          delay: birdDelay,
        }}
        className="fixed bottom-[10%] left-[-60%] md:bottom-[24%] md:left-[-14%] z-1000"
      >
        <Image
          src={"/assets/flyingBird.svg"}
          width={260}
          height={32}
          alt="flying bird from bottom left"
        />
      </motion.div>

      {/* Flying Bird 2 - Right to Left */}
      <motion.div
        initial={{ x: 0, y: 0 }}
        animate={{ x: "calc(100vw + 100%)", y: "-20vh" }}
        transition={{
          duration: 3,
          ease: "easeInOut",
          delay: birdDelay,
        }}
        className="-scale-x-100 fixed bottom-[2%] right-[-60%] md:bottom-[16%] md:right-[-14%] z-1000"
      >
        <Image
          src={"/assets/flyingBird.svg"}
          width={260}
          height={32}
          alt="flying bird from bottom right"
        />
      </motion.div>
    </div>
  );
};

export default HeroContainer;
