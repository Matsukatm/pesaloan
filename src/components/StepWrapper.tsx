'use client';

import { motion } from 'framer-motion';

interface StepWrapperProps {
  children: React.ReactNode;
}

export default function StepWrapper({ children }: StepWrapperProps) {
  return (
    <motion.div
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -100, opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full"
    >
      {children}
    </motion.div>
  );
}
