import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { MENU_VARIANTS, LINK_VARIANTS } from "@/constants/animations";
import { NAV_LINKS } from "@/constants/navigation";
import { ContactButton } from "./ContactButton";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const CloseButton = ({ onClick }: { onClick: () => void }) => (
  <button
    onClick={onClick}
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
);

export const MobileMenu = ({ isOpen, onClose }: MobileMenuProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="md:hidden fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
          />

          <motion.div
            variants={MENU_VARIANTS}
            initial="closed"
            animate="open"
            exit="closed"
            className="md:hidden fixed top-0 right-0 bottom-0 w-[75%] max-w-sm bg-white shadow-2xl z-50 p-8"
          >
            <div className="flex flex-col h-full">
              <CloseButton onClick={onClose} />

              <div className="mb-12 mt-16">
                <Image
                  src="/assets/mainLogo.svg"
                  alt="Coup Logo"
                  width={106.94}
                  height={34}
                />
              </div>

              <nav className="flex flex-col gap-6 mb-auto">
                {NAV_LINKS.map((link, index) => (
                  <motion.div
                    key={link.label}
                    custom={index}
                    variants={LINK_VARIANTS}
                    initial="closed"
                    animate="open"
                  >
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className="text-custom-slate hover:text-primary text-xl font-medium transition-colors block"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <motion.div
                custom={NAV_LINKS.length}
                variants={LINK_VARIANTS}
                initial="closed"
                animate="open"
              >
                <ContactButton isMobile onClick={onClose} />
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
