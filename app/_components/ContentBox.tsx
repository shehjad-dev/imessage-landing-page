import Image from "next/image";
import React from "react";

type Props = {};

const ContentBox = (props: Props) => {
  return (
    <div className="max-w-[97.5%] font-general-sans mx-auto mt-8 md:mt-16 flex items-center justify-center px-4 md:px-0">
      <div className="w-full md:w-184 flex flex-col items-center relative">
        {/* Decorative birds - hidden on mobile */}
        <Image
          src={"/assets/birdIcon.svg"}
          alt="i message icon"
          width={42.36}
          height={13.96}
          className="hidden md:block absolute -left-24 top-36"
        />
        <Image
          src={"/assets/birdIcon.svg"}
          alt="i message icon"
          width={42.36}
          height={13.96}
          className="hidden md:block absolute -right-30 bottom-[33%]"
        />

        <div className="bg-white px-2 py-1 rounded-[200px] flex items-center gap-2 w-fit">
          <Image
            src={"/assets/iMessageIcon.svg"}
            alt="i message icon"
            width={24}
            height={13}
            className="md:w-8 md:h-4.25"
          />
          <p className="text-primary font-medium text-sm md:text-base">
            #1 iMessage Automation Tool
          </p>
        </div>

        <div className="flex flex-col items-center gap-4 md:gap-6 mt-4 md:mt-6">
          <h1 className="text-black text-[32px] md:text-[64px] font-bold leading-[120%] text-center">
            <span className="text-primary">iMessage</span> Automation for Teams
            and AI Workflows.
          </h1>
          <p className="text-center text-black text-[14px] md:text-[18px] leading-[130%] max-w-full md:max-w-146.5">
            Coup lets you, your team, or AI workflows send iMessages directly
            from your phone number, running securely on your Mac or Mac Mini.
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-3 mt-8 md:mt-12 w-full md:w-auto">
          <button className="w-full md:w-auto py-3 border border-primary px-5 leading-[120%] text-base md:text-lg rounded-[50px] font-medium bg-primary text-white cursor-pointer relative">
            Get Started
          </button>
          <button className="w-full md:w-auto py-3 px-5 shadow-inside-button leading-[120%] text-base md:text-lg rounded-[50px] font-medium bg-[#E5F2FF] text-white cursor-pointer relative flex items-center justify-center gap-3">
            <Image
              src={"/assets/logoApple.svg"}
              alt="apple logo"
              width={19.42}
              height={22}
            />
            <div className="w-px h-4.5 bg-slate-500"></div>
            <span className="text-custom-black whitespace-nowrap">
              Download the Mac app
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContentBox;
