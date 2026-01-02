import Link from "next/link";
import { NAV_LINKS } from "@/constants/navigation";

export const NavLinks = () => {
  return (
    <div className="hidden md:flex items-center gap-4">
      {NAV_LINKS.map((link) => (
        <Link
          key={link.label}
          href={link.href}
          className="text-custom-slate hover:text-slate-800 py-2 px-3 text-base font-medium transition-colors"
        >
          {link.label}
        </Link>
      ))}
    </div>
  );
};
