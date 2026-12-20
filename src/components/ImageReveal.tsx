import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface ImageRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  rounded?: string;
}

export function ImageReveal({
  children,
  className = '',
  delay = 0,
  rounded = '16px'
}: ImageRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 18,
        clipPath: `inset(10% 0% 0% 0% round ${rounded})`
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        clipPath: `inset(0% 0% 0% 0% round ${rounded})`
      }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.22, 1, 0.36, 1]
      }}
      className={className}
    >
      <motion.div
        initial={{ scale: 1.06 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{
          duration: 0.72,
          delay,
          ease: [0.22, 1, 0.36, 1]
        }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
