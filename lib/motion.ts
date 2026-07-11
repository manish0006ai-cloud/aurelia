export const motion = {
  duration: {
    fast: 0.25,
    medium: 0.45,
    slow: 0.8,
    hero: 1.5,
  },
  ease: {
    // Awwwards-style luxury easing
    luxury: [0.76, 0, 0.24, 1],
    spring: [0.175, 0.885, 0.32, 1.275],
    expo: [0.19, 1, 0.22, 1],
  },
};

// Reusable Framer Motion variants
export const variants = {
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: { duration: motion.duration.slow, ease: motion.ease.luxury } },
    exit: { opacity: 0, transition: { duration: motion.duration.fast } },
  },
  slideUp: {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0, transition: { duration: motion.duration.slow, ease: motion.ease.luxury } },
  },
};
