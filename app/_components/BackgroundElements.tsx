import { motion } from "framer-motion";
import Image from "next/image";
import { ANIMATION_SPRINGS, ANIMATION_DELAYS } from "@/constants/animations";

export const BackgroundElements = () => {
  return (
    <>
      <div className="bg-white opacity-70 blur-3xl w-60 h-60 md:w-110 md:h-110 rounded-full absolute -top-30 md:-top-55 left-[-10%] md:left-[-4%]" />

      <motion.div
        initial={{ y: 200, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          ...ANIMATION_SPRINGS.birds,
          delay: ANIMATION_DELAYS.desktop.birdsLayer,
        }}
        className="max-w-375 w-[90%] md:w-[70%] z-20 h-auto left-[50%] translate-x-[-50%] fixed bottom-8 md:bottom-15 md:block hidden"
      >
        <Image
          src="/assets/bg-birds-layer-2.png"
          width={2800}
          height={1600}
          alt="birds layer"
          className="w-full h-auto"
        />
      </motion.div>

      <motion.div
        initial={{ y: 300, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={ANIMATION_SPRINGS.slow}
        className="w-full h-auto z-10 fixed bottom-0 md:bottom-[-38%]"
      >
        <Image
          src="/assets/bg-clouds-layer-1.png"
          width={4000}
          height={2000}
          alt="clouds layer"
          className="w-full h-auto"
        />
      </motion.div>
    </>
  );
};
