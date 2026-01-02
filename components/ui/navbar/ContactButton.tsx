interface ContactButtonProps {
  isMobile?: boolean;
  onClick?: () => void;
}

export const ContactButton = ({ isMobile, onClick }: ContactButtonProps) => {
  const baseClasses =
    "rounded-[43.62px] font-medium bg-primary text-white cursor-pointer relative";

  if (isMobile) {
    return (
      <button
        onClick={onClick}
        className={`${baseClasses} w-full py-3 px-5 text-base`}
      >
        Contact Sales
      </button>
    );
  }

  return (
    <button
      className={`${baseClasses} hidden md:block py-2.75 px-4.5 hover:bg-white hover:shadow-custom transition-all duration-500 overflow-hidden group text-base`}
    >
      <span className="group-hover:text-primary z-10 relative leading-[120%]">
        Contact Sales
      </span>
      <div className="w-75 h-16 rounded-[26.62px] transition-all duration-500 ease-in-out bg-white group-hover:-left-1.25 absolute left-full bottom-[50%] translate-y-[50%]" />
    </button>
  );
};
