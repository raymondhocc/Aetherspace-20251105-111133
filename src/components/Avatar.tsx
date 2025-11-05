import React from 'react';
import { motion } from 'framer-motion';
type AvatarProps = {
  isSpeaking: boolean;
  isMuted: boolean;
};
export function Avatar({ isSpeaking, isMuted }: AvatarProps) {
  const mouthPath = isSpeaking
    ? "M 40 70 Q 50 85 60 70" // Open mouth
    : "M 40 75 H 60"; // Closed mouth
  return (
    <motion.div
      animate={{ y: [-5, 5, -5] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      className="relative"
    >
      <motion.svg
        width="120"
        height="120"
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-lg"
      >
        {/* Speaking Glow */}
        <motion.circle
          cx="50"
          cy="50"
          r="48"
          fill="none"
          stroke="hsl(var(--accent))"
          strokeWidth="4"
          initial={{ opacity: 0 }}
          animate={{ opacity: isSpeaking ? 1 : 0 }}
          transition={{ duration: 0.2 }}
        />
        {/* Body */}
        <circle cx="50" cy="50" r="45" fill="hsl(var(--primary))" />
        {/* Eyes */}
        <circle cx="35" cy="45" r="5" fill="white" />
        <circle cx="65" cy="45" r="5" fill="white" />
        <circle cx="36" cy="46" r="2" fill="black" />
        <circle cx="66" cy="46" r="2" fill="black" />
        {/* Mouth */}
        <motion.path
          d={mouthPath}
          stroke="white"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          transition={{ duration: 0.1, ease: 'easeInOut' }}
        />
      </motion.svg>
      {isMuted && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="absolute top-0 right-0 bg-destructive text-destructive-foreground rounded-full p-1.5"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 5L6 9H2v6h4l5 4V5z"></path>
            <line x1="23" y1="9" x2="17" y2="15"></line>
            <line x1="17" y1="9" x2="23" y2="15"></line>
          </svg>
        </motion.div>
      )}
    </motion.div>
  );
}