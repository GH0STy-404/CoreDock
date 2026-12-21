import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';
import { useAppMotion } from '../../providers/MotionProvider';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  tagline?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  title,
  subtitle,
  tagline,
  align = 'center',
  className
}) => {
  const { activeAnimations } = useAppMotion();

  const alignment = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end'
  };

  if (!activeAnimations) {
    return (
      <div className={cn('flex flex-col mb-10', alignment[align], className)}>
        {tagline && (
          <span className="font-outfit text-xs font-semibold tracking-wider text-brand-primary uppercase mb-2">
            {tagline}
          </span>
        )}
        <h2 className="font-outfit text-2xl md:text-3xl font-bold tracking-tight text-text-primary">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-3 text-text-secondary text-xs md:text-sm max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
        <div className="w-12 h-[2px] bg-brand-primary mt-5"></div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={cn('flex flex-col mb-10', alignment[align], className)}
    >
      {tagline && (
        <span className="font-outfit text-xs font-semibold tracking-wider text-brand-primary uppercase mb-2">
          {tagline}
        </span>
      )}

      <h2 className="font-outfit text-2xl md:text-3xl font-bold tracking-tight text-text-primary">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-3 text-text-secondary text-xs md:text-sm max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}

      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.45, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          'w-12 h-[2px] bg-brand-primary mt-5',
          align === 'center' ? 'origin-center' : align === 'right' ? 'origin-right' : 'origin-left'
        )}
      />
    </motion.div>
  );
};

export default SectionTitle;
