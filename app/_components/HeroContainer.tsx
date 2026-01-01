"use client";

import Image from "next/image";
import ContentBox from "./ContentBox";
import Navbar from "./Navbar";

type Props = {};

const HeroContainer = (props: Props) => {
  return (
    <div className="w-screen h-screen custom-hero-gradient pt-10 relative font-general-sans overflow-hidden">
      <div className="bg-white opacity-70 blur-3xl w-110 rounded-full h-110 absolute -top-55 left-[-4%]"></div>

      <div className="relative z-50">
        <Navbar />

        <ContentBox />
      </div>

      <div className="flex flex-col z-30 items-center gap-2 fixed left-[50%] translate-x-[-50%] bottom-18.5">
        {/* <div className="flex flex-col z-30 items-center gap-2 fixed left-[50%] translate-x-[-50%] bottom-18.5"> */}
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

      <Image
        src={"/assets/bg-birds-layer-2.png"}
        width={2800}
        height={1600}
        alt="scroll down icon"
        className="max-w-375 w-[70%] z-20 h-auto left-[50%] translate-x-[-50%] fixed bottom-15"
        // className="max-w-375 w-[70%] z-20 h-auto left-[50%] translate-x-[-50%] fixed bottom-0"
      />
      <Image
        src={"/assets/bg-clouds-layer-1.png"}
        width={4000}
        height={2000}
        alt="scroll down icon"
        className="w-full h-auto z-10 fixed bottom-[-38%]"
      />
    </div>
  );
};

export default HeroContainer;
