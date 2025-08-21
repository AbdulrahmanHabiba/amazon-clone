import { motion, Variants } from 'framer-motion';
import React from 'react';

interface ZoomInProps {
  children: React.ReactNode;
  duration?: number;
  delay?: number;
  scaleFrom?: number;
  className?: string;
}

const zoomInVariants: Variants = {
  hidden: (custom: any) => ({
    opacity: 0,
    scale: custom.scaleFrom,
  }),
  visible: (custom: any) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: custom.duration,
      delay: custom.delay,
      ease: 'easeOut',
    },
  }),
};

const ZoomIn: React.FC<ZoomInProps> = ({
  children,
  duration = 0.5,
  delay = 0,
  scaleFrom = 0.95,
  className = '',
}) => (
  <motion.div
    className={className}
    custom={{ duration, delay, scaleFrom }}
    variants={zoomInVariants}
    initial="hidden"
    animate="visible"
    exit="hidden"
  >
    {children}
  </motion.div>
);

export default ZoomIn;
