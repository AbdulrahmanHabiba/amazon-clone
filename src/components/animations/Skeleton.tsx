import { motion } from 'framer-motion';
import React from 'react';

interface SkeletonProps {
  width?: string | number;
  height?: string | number;
  borderRadius?: string | number;
  className?: string;
}

const Skeleton: React.FC<SkeletonProps> = ({
  width = '100%',
  height = 16,
  borderRadius = 8,
  className = '',
}) => (
  <motion.div
    className={`bg-muted animate-pulse ${className}`}
    style={{ width, height, borderRadius }}
    initial={{ opacity: 0.5 }}
    animate={{ opacity: [0.5, 1, 0.5] }}
    transition={{ duration: 1.2, repeat: Infinity }}
  />
);

export default Skeleton;
