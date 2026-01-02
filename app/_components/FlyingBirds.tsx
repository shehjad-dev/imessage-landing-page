import { motion } from "framer-motion";
import Image from "next/image";

interface FlyingBirdsProps {
  delay: number;
}

export const FlyingBirds = ({ delay }: FlyingBirdsProps) => {
  const birdAnimation = {
    initial: { x: 0, y: 0 },
    animate: { x: "calc(100vw + 100%)", y: "-20vh" },
    transition: {
      duration: 3,
      ease: "easeInOut" as const,
      delay,
    },
  };

  return (
    <>
      <motion.div
        {...birdAnimation}
        className="fixed bottom-[10%] left-[-60%] md:bottom-[24%] md:left-[-14%] z-1000"
      >
        <Image
          src="/assets/flyingBird.svg"
          width={260}
          height={32}
          alt="flying bird from bottom left"
        />
      </motion.div>

      <motion.div
        {...birdAnimation}
        className="-scale-x-100 fixed bottom-[2%] right-[-60%] md:bottom-[16%] md:right-[-14%] z-1000"
      >
        <Image
          src="/assets/flyingBird.svg"
          width={260}
          height={32}
          alt="flying bird from bottom right"
        />
      </motion.div>
    </>
  );
};
