import { motion, Variants } from 'framer-motion';
import React from 'react';

interface FadeInProps {
  children: React.ReactNode;
  duration?: number;
  delay?: number;
  className?: string;
}

const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  visible: (custom: any) => ({
    opacity: 1,
    transition: {
      duration: custom.duration,
      delay: custom.delay,
      ease: 'easeOut',
    },
  }),
};

const FadeIn: React.FC<FadeInProps> = ({
  children,
  duration = 0.5,
  delay = 0,
  className = '',
}) => (
  <motion.div
    className={className}
    custom={{ duration, delay }}
    variants={fadeInVariants}
    initial="hidden"
    animate="visible"
    exit="hidden"
  >
    {children}
  </motion.div>
);

export default FadeIn;
