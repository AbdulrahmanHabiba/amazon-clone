import { motion, Variants } from 'framer-motion';
import React from 'react';

interface SlideUpProps {
  children: React.ReactNode;
  duration?: number;
  delay?: number;
  distance?: number;
  className?: string;
}

const slideUpVariants: Variants = {
  hidden: (custom: any) => ({
    opacity: 0,
    y: custom.distance,
  }),
  visible: (custom: any) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: custom.duration,
      delay: custom.delay,
      ease: 'easeOut',
    },
  }),
};

const SlideUp: React.FC<SlideUpProps> = ({
  children,
  duration = 0.5,
  delay = 0,
  distance = 32,
  className = '',
}) => (
  <motion.div
    className={className}
    custom={{ duration, delay, distance }}
    variants={slideUpVariants}
    initial="hidden"
    animate="visible"
    exit="hidden"
  >
    {children}
  </motion.div>
);

export default SlideUp;
