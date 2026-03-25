import React, { useRef, useEffect } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';

interface SciFiRevealProps {
  children: React.ReactNode;
  width?: 'w-full' | 'w-fit' | 'w-auto';
  delay?: number;
  duration?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
}

const SciFiReveal: React.FC<SciFiRevealProps> = ({ 
  children, 
  width = 'w-auto', 
  delay = 0, 
  duration = 0.6,
  direction = 'up'
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [isInView, controls]);

  const yOffset = direction === 'up' ? 40 : direction === 'down' ? -40 : 0;
  const xOffset = direction === 'left' ? 40 : direction === 'right' ? -40 : 0;

  return (
    <div ref={ref} className={`relative ${width}`}>
      <motion.div
        variants={{
          hidden: { 
            opacity: 0, 
            y: yOffset,
            x: xOffset,
            filter: 'blur(12px) brightness(1.5)', 
            scale: 0.98 
          },
          visible: { 
            opacity: 1, 
            y: 0, 
            x: 0,
            filter: 'blur(0px) brightness(1)', 
            scale: 1 
          },
        }}
        initial="hidden"
        animate={controls}
        transition={{ 
          duration: duration, 
          delay: delay, 
          ease: [0.22, 1, 0.36, 1] 
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};

export default SciFiReveal;
