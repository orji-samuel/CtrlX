
import { motion, useReducedMotion } from "motion/react";

function AnimatedXMark({ className = "" }) {
  const reduceMotion = useReducedMotion();

  const upperMotion = reduceMotion
    ? { y: 0 }
    : { y: [0, -12, -12, 0] };

  const lowerMotion = reduceMotion
    ? { y: 0 }
    : { y: [0, 12, 12, 0] };

  const cutMotion = reduceMotion
    ? { opacity: 0 }
    : {
        pathLength: [0, 1, 0],
        opacity: [0, 1, 0],
      };

  return (
    <motion.svg
      viewBox="0 0 100 100"
      className={className}
      role="img"
      aria-label="Ctrl X animated symbol"
    >
      {/* Upper half of the X */}

      <motion.path
        d="M18 18 L50 50"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        initial={{ pathLength: reduceMotion ? 1 : 0 }}
        animate={{
          pathLength: 1,
          ...upperMotion,
        }}
        transition={{
          pathLength: { duration: 0.8, ease: "easeInOut" },
          y: {
            delay: 1.25,
            duration: 1.1,
            times: [0, 0.3, 0.7, 1],
            ease: "easeInOut",
          },
        }}
      />

      <motion.path
        d="M82 18 L50 50"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        initial={{ pathLength: reduceMotion ? 1 : 0 }}
        animate={{
          pathLength: 1,
          ...upperMotion,
        }}
        transition={{
          pathLength: { duration: 0.8, ease: "easeInOut" },
          y: {
            delay: 1.25,
            duration: 1.1,
            times: [0, 0.3, 0.7, 1],
            ease: "easeInOut",
          },
        }}
      />

      {/* Lower half of the X */}

      <motion.path
        d="M18 82 L50 50"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        initial={{ pathLength: reduceMotion ? 1 : 0 }}
        animate={{
          pathLength: 1,
          ...lowerMotion,
        }}
        transition={{
          pathLength: { duration: 0.8, ease: "easeInOut" },
          y: {
            delay: 1.25,
            duration: 1.1,
            times: [0, 0.3, 0.7, 1],
            ease: "easeInOut",
          },
        }}
      />

      <motion.path
        d="M82 82 L50 50"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        initial={{ pathLength: reduceMotion ? 1 : 0 }}
        animate={{
          pathLength: 1,
          ...lowerMotion,
        }}
        transition={{
          pathLength: { duration: 0.8, ease: "easeInOut" },
          y: {
            delay: 1.25,
            duration: 1.1,
            times: [0, 0.3, 0.7, 1],
            ease: "easeInOut",
          },
        }}
      />

      {/* The cutting line */}

      <motion.path
        d="M5 50 H95"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        initial={{
          pathLength: 0,
          opacity: 0,
        }}
        animate={cutMotion}
        transition={{
          delay: 0.95,
          duration: 0.65,
          ease: "easeInOut",
        }}
      />
    </motion.svg>
  );
}

export default AnimatedXMark;
