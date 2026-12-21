import { TargetAndTransition } from 'framer-motion';

export const cardHover: TargetAndTransition = {
  y: -3,
  borderColor: 'rgba(234, 88, 12, 0.45)',
  boxShadow: '0 10px 26px rgba(0, 0, 0, 0.18), 0 0 14px rgba(234, 88, 12, 0.08)',
  transition: { duration: 0.22, ease: 'easeOut' }
};

export const buttonHover: TargetAndTransition = {
  scale: 1.02,
  boxShadow: '0 0 14px rgba(234, 88, 12, 0.25)',
  transition: { duration: 0.15, ease: 'easeInOut' }
};

export const linkHover: TargetAndTransition = {
  color: '#EA580C',
  transition: { duration: 0.15 }
};

export const borderIndicatorHover: TargetAndTransition = {
  width: '100%',
  transition: { duration: 0.25, ease: 'easeInOut' }
};
