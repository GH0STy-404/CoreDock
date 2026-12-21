import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';
import { useAppMotion } from '../../providers/MotionProvider';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  dashed?: boolean;
  onClick?: () => void;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className,
  hoverEffect = true,
  dashed = false,
  onClick
}) => {
  const { activeAnimations } = useAppMotion();

  return (
    <motion.div
      onClick={onClick}
      whileHover={
        hoverEffect && activeAnimations
          ? { y: -4, transition: { duration: 0.2, ease: 'easeOut' } }
          : undefined
      }
      whileTap={
        hoverEffect && activeAnimations
          ? { scale: 0.985, y: -1, transition: { duration: 0.12, ease: 'easeOut' } }
          : undefined
      }
      className={cn(
        'bg-glass rounded-lg p-6 relative overflow-hidden transition-colors duration-300 border border-border-glass group [&>*:not([data-bg])]:relative [&>*:not([data-bg])]:z-10',
        dashed && 'border-dashed bg-bg-surface/25',
        hoverEffect &&
          'hover:border-brand-primary/45 active:border-brand-primary/50 hover:shadow-[0_12px_30px_rgba(234,88,12,0.12)] active:shadow-[0_8px_20px_rgba(234,88,12,0.15)]',
        onClick && 'cursor-pointer',
        className
      )}
    >
      {/* Subtle CAD dot pattern inside cards */}
      <div
        data-bg="true"
        aria-hidden="true"
        className="absolute inset-0 bg-telemetry-nodes opacity-10 pointer-events-none z-0"
      />

      {children}
    </motion.div>
  );
};

export default GlassCard;
