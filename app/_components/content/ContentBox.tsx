import { Badge } from "./Badge";
import { HeroText } from "./HeroText";
import { CTAButtons } from "./CTAButtons";
import { DecorativeBirds } from "./DecorativeBirds";

const ContentBox = () => {
  return (
    <div className="max-w-[97.5%] font-general-sans mx-auto mt-8 md:mt-16 flex items-center justify-center px-4 md:px-0">
      <div className="w-full md:w-184 flex flex-col items-center relative">
        <DecorativeBirds />
        <Badge />
        <HeroText />
        <CTAButtons />
      </div>
    </div>
  );
};

export default ContentBox;
