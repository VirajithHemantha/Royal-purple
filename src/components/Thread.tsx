import { useRef, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

/**
 * The silver thread from the envelope, carried down the page.
 * Every section picks it up at the top centre and hands it on at the bottom
 * centre, so the pieces read as one line. It is revealed as the guest scrolls.
 */
export function ThreadReveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 75%'] });
  const clipPath = useTransform(scrollYProgress, (v) => `inset(0 -20px ${(1 - v) * 100}% -20px)`);

  return (
    <motion.div ref={ref} aria-hidden="true" className={`thread-layer ${className}`} style={still ? undefined : { clipPath }}>
      {children}
    </motion.div>
  );
}

export function Strand({ d, className = '' }: { d: string; className?: string }) {
  return (
    <svg className={`strand ${className}`} viewBox="0 0 100 100" preserveAspectRatio="none">
      <path d={d} className="strand-shade" vectorEffect="non-scaling-stroke" />
      <path d={d} className="strand-light" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** Swings out from the centre, runs down one margin, and returns to the centre. */
export function SideThread({ side }: { side: 'left' | 'right' }) {
  return (
    <ThreadReveal className={`side-thread side-thread--${side}`}>
      <Strand className="side-thread__out" d="M100 0 C100 70 0 30 0 100" />
      <Strand className="side-thread__run" d="M50 0 L50 100" />
      <Strand className="side-thread__back" d="M0 0 C0 70 100 30 100 100" />
    </ThreadReveal>
  );
}
