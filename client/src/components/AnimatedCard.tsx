import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface AnimatedCardProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  onClick?: () => void;
  isActive?: boolean;
}

/**
 * AnimatedCard Component
 * Provides smooth entrance animation and hover effects for cards
 * Uses Framer Motion for professional animations
 */
export function AnimatedCard({
  children,
  delay = 0,
  className = '',
  onClick,
  isActive = false,
}: AnimatedCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: 0.8,
        delay,
      }}
      whileHover={{
        y: -12,
        scale: 1.02,
        boxShadow: '0 25px 50px rgba(27, 94, 32, 0.2)',
      }}
      onClick={onClick}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface AnimatedIconProps {
  children: ReactNode;
  className?: string;
}

/**
 * AnimatedIcon Component
 * Smooth scale and rotation on hover
 */
export function AnimatedIcon({ children, className = '' }: AnimatedIconProps) {
  return (
    <motion.div
      whileHover={{
        scale: 1.15,
        rotate: 5,
      }}
      transition={{
        duration: 0.4,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface AnimatedButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

/**
 * AnimatedButton Component
 * Smooth scale and shadow effects on hover
 */
export function AnimatedButton({
  children,
  className = '',
  onClick,
}: AnimatedButtonProps) {
  return (
    <motion.button
      whileHover={{
        scale: 1.05,
        boxShadow: '0 15px 30px rgba(27, 94, 32, 0.3)',
      }}
      whileTap={{
        scale: 0.98,
      }}
      transition={{
        duration: 0.3,
      }}
      onClick={onClick}
      className={className}
    >
      {children}
    </motion.button>
  );
}

interface AnimatedNumberProps {
  value: string;
  className?: string;
}

/**
 * AnimatedNumber Component
 * Smooth scale animation on hover
 */
export function AnimatedNumber({ value, className = '' }: AnimatedNumberProps) {
  return (
    <motion.div
      whileHover={{
        scale: 1.1,
      }}
      transition={{
        duration: 0.4,
      }}
      className={className}
    >
      {value}
    </motion.div>
  );
}

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * ScrollReveal Component
 * Reveals content on scroll with smooth animation
 */
export function ScrollReveal({ children, className = '', delay = 0 }: ScrollRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{
        duration: 0.8,
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
