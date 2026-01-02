import Image from "next/image";

export const DecorativeBirds = () => {
  return (
    <>
      <Image
        src="/assets/birdIcon.svg"
        alt="decorative bird"
        width={42.36}
        height={13.96}
        className="hidden md:block absolute -left-24 top-36"
      />
      <Image
        src="/assets/birdIcon.svg"
        alt="decorative bird"
        width={42.36}
        height={13.96}
        className="hidden md:block absolute -right-30 bottom-[33%]"
      />
    </>
  );
};
