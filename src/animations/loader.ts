import { Variants } from 'framer-motion';

export interface BootStep {
  id: string;
  label: string;
  duration: number;
}

export const BOOT_SEQUENCE: BootStep[] = [
  { id: 'core', label: 'Initializing CoreDock Lab interface...', duration: 250 },
  { id: 'catalog', label: 'Loading machine specifications...', duration: 250 },
  { id: 'ready', label: 'Ready', duration: 200 }
];

export const loaderContainerVariants: Variants = {
  initial: { opacity: 1 },
  exit: { opacity: 0, transition: { duration: 0.4, ease: 'easeInOut' } }
};
