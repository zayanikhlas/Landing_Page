"use client";

import { motion } from "framer-motion";

interface LeaderLineProps {
  direction: "vertical" | "horizontal";
  length: number;
}

export default function LeaderLine({ direction, length }: LeaderLineProps) {
  const isVertical = direction === "vertical";

  return (
    <div style={{ alignSelf: "center", position: "relative" }}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        style={{
          position: "absolute",
          width: isVertical ? 1 : length,
          height: isVertical ? length : 1,
        }}
      >
        <line
          x1="0"
          y1="0"
          x2={isVertical ? 0 : length}
          y2={isVertical ? length : 0}
          stroke="grey"
          strokeWidth="1"
        />
      </svg>
      <motion.svg
        xmlns="http://www.w3.org/2000/svg"
        style={{
          position: "absolute",
          width: isVertical ? 1 : length,
          height: isVertical ? length : 1,
          overflow: "visible",
        }}
      >
        <motion.line
          x1="0"
          y1="0"
          x2={isVertical ? 0 : length}
          y2={isVertical ? length : 0}
          stroke="white"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatType: "loop",
            repeatDelay: 1,
          }}
        />
      </motion.svg>
    </div>
  );
}
