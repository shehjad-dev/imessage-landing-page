"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Props = {};

const Navbar = (props: Props) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const menuVariants = {
    closed: {
      x: "100%",
      transition: {
        type: "spring" as const,
        stiffness: 400,
        damping: 40,
      },
    },
    open: {
      x: 0,
      transition: {
        type: "spring" as const,
        stiffness: 400,
        damping: 40,
      },
    },
  };

  const linkVariants = {
    closed: { x: 50, opacity: 0 },
    open: (i: number) => ({
      x: 0,
      opacity: 1,
      transition: {
        delay: i * 0.1,
        type: "spring" as const,
        stiffness: 300,
        damping: 24,
      },
    }),
  };

  const navLinks = [
    { href: "/", label: "How it Works" },
    { href: "/", label: "Pricing" },
    { href: "/", label: "Use Case" },
    { href: "/", label: "FAQ" },
  ];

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

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-custom-slate hover:text-slate-800 py-2 px-3 text-base font-medium transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden flex flex-col justify-center items-center w-10 h-10 relative z-50"
          aria-label="Toggle menu"
        >
          <motion.span
            animate={isMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className="w-6 h-0.5 bg-primary block mb-1.5 origin-center"
          />
          <motion.span
            animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
            className="w-6 h-0.5 bg-primary block mb-1.5"
          />
          <motion.span
            animate={isMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            className="w-6 h-0.5 bg-primary block origin-center"
          />
        </button>

        {/* Desktop Contact Button */}
        <button className="hidden md:block py-2.75 px-4.5 rounded-[43.62px] hover:bg-white hover:shadow-custom transition-all duration-500 overflow-hidden group font-medium bg-primary text-white cursor-pointer relative text-base">
          <span className="group-hover:text-primary z-10 relative leading-[120%]">
            Contact Sales
          </span>
          <div className="w-75 h-16 rounded-[26.62px] transition-all duration-500 ease-in-out bg-white group-hover:-left-1.25 absolute left-full bottom-[50%] translate-y-[50%]"></div>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleMenu}
              className="md:hidden fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
            />

            {/* Menu Panel */}
            <motion.div
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="md:hidden fixed top-0 right-0 bottom-0 w-[75%] max-w-sm bg-white shadow-2xl z-50 p-8"
            >
              <div className="flex flex-col h-full">
                {/* Close Button */}
                <button
                  onClick={toggleMenu}
                  className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center"
                  aria-label="Close menu"
                >
                  <motion.div
                    initial={{ rotate: 0, scale: 0 }}
                    animate={{ rotate: 90, scale: 1 }}
                    exit={{ rotate: 0, scale: 0 }}
                    transition={{ type: "spring" as const, stiffness: 300, damping: 25 }}
                    className="relative w-6 h-6"
                  >
                    <span className="absolute top-1/2 left-0 w-6 h-0.5 bg-primary transform -translate-y-1/2 rotate-45" />
                    <span className="absolute top-1/2 left-0 w-6 h-0.5 bg-primary transform -translate-y-1/2 -rotate-45" />
                  </motion.div>
                </button>

                {/* Logo in mobile menu */}
                <div className="mb-12 mt-16">
                  <Image
                    src="/assets/mainLogo.svg"
                    alt="Coup Logo"
                    width={106.94}
                    height={34}
                  />
                </div>

                {/* Navigation Links */}
                <nav className="flex flex-col gap-6 mb-auto">
                  {navLinks.map((link, i) => (
                    <motion.div
                      key={link.label}
                      custom={i}
                      variants={linkVariants}
                      initial="closed"
                      animate="open"
                    >
                      <Link
                        href={link.href}
                        onClick={toggleMenu}
                        className="text-custom-slate hover:text-primary text-xl font-medium transition-colors block"
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  ))}
                </nav>

                {/* Contact Button */}
                <motion.button
                  custom={navLinks.length}
                  variants={linkVariants}
                  initial="closed"
                  animate="open"
                  className="w-full py-3 px-5 rounded-[43.62px] font-medium bg-primary text-white cursor-pointer text-base"
                  onClick={toggleMenu}
                >
                  Contact Sales
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
