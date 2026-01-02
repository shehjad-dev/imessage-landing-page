import Image from "next/image";

export const CTAButtons = () => {
  return (
    <div className="flex flex-col md:flex-row items-center gap-3 mt-8 md:mt-12 w-full md:w-auto">
      <button className="w-full md:w-auto py-3 border border-primary px-5 leading-[120%] text-base md:text-lg rounded-[50px] font-medium bg-primary text-white cursor-pointer relative">
        Get Started
      </button>
      <button className="w-full md:w-auto py-3 px-5 shadow-inside-button leading-[120%] text-base md:text-lg rounded-[50px] font-medium bg-[#E5F2FF] text-white cursor-pointer relative flex items-center justify-center gap-3">
        <Image
          src="/assets/logoApple.svg"
          alt="apple logo"
          width={19.42}
          height={22}
        />
        <div className="w-px h-4.5 bg-slate-500" />
        <span className="text-custom-black whitespace-nowrap">
          Download the Mac app
        </span>
      </button>
    </div>
  );
};
