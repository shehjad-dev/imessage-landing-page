"use client";

import { useState } from "react";
import Image from "next/image";
import { HamburgerButton } from "./HamburgerButton";
import { NavLinks } from "./NavLinks";
import { ContactButton } from "./ContactButton";
import { MobileMenu } from "./MobileMenu";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <div className="max-w-[90vw] md:max-w-300 shadow-none font-general-sans bg-white h-16 md:h-20.5 rounded-[200px] flex items-center justify-between px-3 md:px-5 mx-auto relative z-50">
        <Image
          src="/assets/mainLogo.svg"
          alt="Coup Logo"
          width={80}
          height={26}
          className="ml-1 md:w-[106.94px] md:h-8.5"
        />

        <NavLinks />
        <HamburgerButton isOpen={isMenuOpen} onClick={toggleMenu} />
        <ContactButton />
      </div>

      <MobileMenu isOpen={isMenuOpen} onClose={closeMenu} />
    </>
  );
};

export default Navbar;
