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
  duration = 1.2, // Increased from 0.6 to 1.2
  direction = 'up'
}) => {
  const ref = useRef(null);
  
  // margin "-100px" means it triggers when it's 100px inside the viewport
  // but for the first section (Hero), this might delay it too much or cause issues on small screens.
  // We use margin "0px" to trigger as soon as it enters.
  const isInView = useInView(ref, { once: true, margin: '0px' });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [isInView, controls]);

  const yOffset = direction === 'up' ? 80 : direction === 'down' ? -80 : 0;
  const xOffset = direction === 'left' ? 80 : direction === 'right' ? -80 : 0;

  return (
    <div ref={ref} className={`relative block ${width} overflow-hidden`}>
      {/* Scanning Line Effect */}
      <motion.div
        variants={{
          hidden: { top: '0%', opacity: 0 },
          visible: { 
            top: '100%', 
            opacity: [0, 0.8, 0.8, 0],
            transition: { 
              duration: duration * 0.8, 
              delay: delay + 0.1, 
              ease: 'linear' 
            }
          }
        }}
        initial="hidden"
        animate={controls}
        className="absolute left-0 right-0 h-[2px] bg-[#8ff5ff] shadow-[0_0_15px_#8ff5ff] z-50 pointer-events-none"
      />

      {/* Main Content Reveal */}
      <motion.div
        variants={{
          hidden: { 
            opacity: 0, 
            y: yOffset,
            x: xOffset,
            filter: 'blur(20px) contrast(1.5)', 
            scale: 1.05,
            clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)' // Start wiped out
          },
          visible: { 
            opacity: 1, 
            y: 0, 
            x: 0,
            filter: 'blur(0px) contrast(1)', 
            scale: 1,
            clipPath: 'polygon(0 -20%, 100% -20%, 100% 120%, 0 120%)', // End fully revealed (with overflow buffer)
            transition: { 
              duration: duration, 
              delay: delay, 
              ease: [0.16, 1, 0.3, 1] // ease-out-expo
            }
          },
        }}
        initial="hidden"
        animate={controls}
      >
        {children}
      </motion.div>
    </div>
  );
};

export default SciFiReveal;
