import Image from "next/image";
import Link from "next/link";
import React from "react";

type Props = {};

const Navbar = (props: Props) => {
  return (
    <div className="max-w-300 shadow-none font-general-sans bg-white h-20.5 rounded-[200px] flex items-center justify-between px-5 mx-auto">
      <Image
        src="/assets/mainLogo.svg"
        alt="Coup Logo"
        width={106.94}
        height={34}
        className="ml-1"
      />

      <div className="flex items-center gap-4">
        <Link
          href="/"
          className="text-custom-slate hover:text-slate-800 py-2 px-3 text-base font-medium"
        >
          How it Works
        </Link>
        <Link
          href="/"
          className="text-custom-slate hover:text-slate-800 py-2 px-3 text-base font-medium"
        >
          Pricing
        </Link>
        <Link
          href="/"
          className="text-custom-slate hover:text-slate-800 py-2 px-3 text-base font-medium"
        >
          Use Case
        </Link>
        <Link
          href="/"
          className="text-custom-slate hover:text-slate-800 py-2 px-3 text-base font-medium"
        >
          FAQ
        </Link>
      </div>

      <button className="py-2.75 px-4.5 rounded-[43.62px] hover:bg-white hover:shadow-custom transition-all duration-500 overflow-hidden group font-medium bg-primary text-white cursor-pointer relative">
        <span className="group-hover:text-primary z-10 relative text-base leading-[120%]">
          Contact Sales
        </span>
        <div className="w-75 h-16 rounded-[26.62px] transition-all duration-500 ease-in-out bg-white group-hover:-left-1.25 absolute left-full bottom-[50%] translate-y-[50%]"></div>
      </button>
    </div>
  );
};

export default Navbar;
