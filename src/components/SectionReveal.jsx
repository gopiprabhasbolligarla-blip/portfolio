import React, { createContext, useContext } from 'react';
import { motion } from 'framer-motion';
import { useReveal } from '../hooks/useReveal';

export const RevealContext = createContext({ isVisible: true, direction: 'down' });

export function HeadingUnderline({ className = '' }) {
  const { isVisible } = useContext(RevealContext);
  return (
    <motion.div
      initial={false}
      animate={{
        scaleX: isVisible ? 1 : 0,
        opacity: isVisible ? 1 : 0,
      }}
      transition={
        isVisible
          ? { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.12 }
          : { duration: 0 }
      }
      style={{
        background: 'var(--accent)',
        transformOrigin: 'left',
        willChange: isVisible ? 'transform, opacity' : 'auto',
      }}
      className={`h-[2px] w-10 rounded-full mt-3 mb-8 ${className}`}
      aria-hidden="true"
    />
  );
}

export default function SectionReveal({
  children,
  className = '',
  delay = 0,
  threshold = 0.15,
  as = 'div',
}) {
  const { elementRef, isVisible, direction } = useReveal(threshold);

  const initialY = direction === 'down' ? 16 : -16;

  const MotionComponent = motion[as] || motion.div;

  return (
    <RevealContext.Provider value={{ isVisible, direction }}>
      <MotionComponent
        ref={elementRef}
        initial={false}
        animate={{
          opacity: isVisible ? 1 : 0,
          y: isVisible ? 0 : initialY,
        }}
        transition={
          isVisible
            ? {
                type: 'spring',
                stiffness: 160,
                damping: 22,
                delay,
              }
            : { duration: 0 }
        }
        style={{
          willChange: isVisible ? 'transform, opacity' : 'auto',
        }}
        className={className}
      >
        {typeof children === 'function' ? children({ isVisible, direction }) : children}
      </MotionComponent>
    </RevealContext.Provider>
  );
}
