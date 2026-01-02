export const ANIMATION_SPRINGS = {
  fast: {
    type: "spring" as const,
    stiffness: 400,
    damping: 40,
  },
  medium: {
    type: "spring" as const,
    stiffness: 300,
    damping: 24,
  },
  slow: {
    type: "spring" as const,
    stiffness: 80,
    damping: 25,
    mass: 1.2,
  },
  birds: {
    type: "spring" as const,
    stiffness: 90,
    damping: 20,
    mass: 1,
  },
};

export const ANIMATION_DELAYS = {
  mobile: {
    flyingBirds: 1,
    birdsLayer: 0.4,
  },
  desktop: {
    flyingBirds: 2.2,
    birdsLayer: 0.4,
  },
};

export const MENU_VARIANTS = {
  closed: {
    x: "100%",
    transition: ANIMATION_SPRINGS.fast,
  },
  open: {
    x: 0,
    transition: ANIMATION_SPRINGS.fast,
  },
};

export const LINK_VARIANTS = {
  closed: { x: 50, opacity: 0 },
  open: (index: number) => ({
    x: 0,
    opacity: 1,
    transition: {
      delay: index * 0.1,
      ...ANIMATION_SPRINGS.medium,
    },
  }),
};
