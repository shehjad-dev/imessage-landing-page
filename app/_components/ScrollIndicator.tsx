import Image from "next/image";

export const ScrollIndicator = () => {
  return (
    <div className="hidden md:flex flex-col z-30 items-center gap-2 fixed left-[50%] translate-x-[-50%] bottom-18.5">
      <p className="text-lg text-custom-black font-medium leading-[130%]">
        Scroll to learn more
      </p>
      <Image
        src="/assets/arrDownIcon.svg"
        width={32}
        height={32}
        alt="scroll down icon"
      />
    </div>
  );
};
