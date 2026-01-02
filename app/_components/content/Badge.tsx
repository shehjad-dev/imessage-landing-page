import Image from "next/image";

export const Badge = () => {
  return (
    <div className="bg-white px-2 py-1 rounded-[200px] flex items-center gap-2 w-fit">
      <Image
        src="/assets/iMessageIcon.svg"
        alt="iMessage icon"
        width={24}
        height={13}
        className="md:w-8 md:h-4.25"
      />
      <p className="text-primary font-medium text-sm md:text-base">
        #1 iMessage Automation Tool
      </p>
    </div>
  );
};
