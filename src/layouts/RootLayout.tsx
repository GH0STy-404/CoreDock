import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, Mail, MapPin, Sun, Moon } from 'lucide-react';
import { useAppTheme } from '../providers/ThemeProvider';
import { useAppMotion } from '../providers/MotionProvider';
import { BRAND_CONFIG } from '../config/brand';
import CanvasBackground from '../components/CanvasBackground';

import logoDark from '../../coredock logo (white).png';
import logoLight from '../../coredock logo (black).png';

interface RootLayoutProps {
  children: React.ReactNode;
}

export const RootLayout: React.FC<RootLayoutProps> = ({ children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { themeMode, toggleTheme } = useAppTheme();
  const { activeAnimations } = useAppMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 30, restDelta: 0.001 });

  const navigation = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Technology', path: '/technology' },
    { name: 'Materials', path: '/materials' },
    { name: 'Applications', path: '/applications' },
    { name: 'About', path: '/about' },
    { name: 'Support', path: '/support' }
  ];

  const activeLogo = themeMode === 'dark' ? logoDark : logoLight;

  return (
    <div className="min-h-screen flex flex-col relative bg-bg-base transition-colors duration-300">
      <CanvasBackground />

      {/* HEADER NAVBAR */}
      <header className="sticky top-0 z-40 w-full bg-glass border-b border-border-glass backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
          {/* Logo - no hover/click outline, visible keyboard focus */}
          <Link
            to="/"
            className="flex items-center gap-2 select-none group flex-shrink-0 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base"
          >
            <img
              src={activeLogo}
              alt="CoreDock Lab"
              className="h-8 w-auto object-contain transition-all duration-300"
            />
            <div className="flex flex-col select-none leading-none">
              <span className="font-outfit font-bold tracking-widest text-text-primary text-xs sm:text-sm uppercase">
                COREDOCK
              </span>
              <div className="flex items-center gap-1 mt-0.5">
                <div className="flex-grow h-[1px] bg-brand-primary min-w-[10px]"></div>
                <span className="text-[8px] sm:text-[9px] font-outfit font-bold tracking-widest text-brand-primary uppercase">
                  LAB
                </span>
                <div className="flex-grow h-[1px] bg-brand-primary min-w-[10px]"></div>
              </div>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-6" aria-label="Main navigation">
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `text-[11px] font-outfit uppercase tracking-wider transition-all duration-300 relative py-1 whitespace-nowrap rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary ${
                    isActive
                      ? 'text-brand-primary font-bold'
                      : 'text-text-secondary hover:text-text-primary'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.name}</span>
                    {isActive &&
                      (activeAnimations ? (
                        <motion.span
                          layoutId="nav-active-underline"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute bottom-0 left-0 w-full h-[1.5px] bg-brand-primary"
                        />
                      ) : (
                        <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-brand-primary" />
                      ))}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* RIGHT ACTION BARS */}
          <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
            <button
              id="themeToggleBtn"
              type="button"
              onClick={(e) => toggleTheme(e)}
              className="p-2 rounded bg-bg-surface/50 border border-border-glass text-text-secondary hover:text-text-primary cursor-pointer transition-colors flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
              title={themeMode === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label={themeMode === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {themeMode === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <Link
              to="/contact"
              className="px-4 py-1.5 rounded bg-brand-primary text-white border border-brand-primary font-outfit font-semibold tracking-wide text-xs uppercase hover:bg-transparent hover:text-brand-primary transition-all duration-300 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
            >
              Request a Quote
            </Link>
          </div>

          {/* MOBILE CONTROLS */}
          <div className="lg:hidden flex items-center gap-2 flex-shrink-0">
            <button
              type="button"
              onClick={(e) => toggleTheme(e)}
              className="p-1.5 rounded bg-bg-surface/50 border border-border-glass text-text-secondary hover:text-text-primary cursor-pointer transition-colors flex items-center justify-center"
              title={themeMode === 'dark' ? 'Light Mode' : 'Dark Mode'}
              aria-label={themeMode === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {themeMode === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 rounded bg-bg-surface/50 border border-border-glass text-text-secondary cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
        {activeAnimations && (
          <motion.div
            style={{ scaleX }}
            className="h-[2px] w-full bg-brand-primary origin-left"
          />
        )}
      </header>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={activeAnimations ? { opacity: 0, y: -12 } : false}
            animate={{ opacity: 1, y: 0 }}
            exit={activeAnimations ? { opacity: 0, y: -12 } : undefined}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed inset-0 top-16 z-30 bg-bg-base lg:hidden flex flex-col p-6 overflow-y-auto"
          >
            <div className="flex-grow space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center text-sm font-outfit uppercase tracking-wider text-text-secondary hover:text-brand-primary py-4 border-b border-border-glass transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </div>

            <div className="mt-8 space-y-3">
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-center py-3 rounded bg-brand-primary text-white font-outfit font-bold text-xs uppercase hover:bg-transparent hover:text-brand-primary border border-brand-primary transition-all"
              >
                Request a Quote
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MAIN VIEWPORT */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {children}
      </main>

      {/* FOOTER */}
      <footer className="bg-bg-surface border-t border-border-primary pt-12 pb-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10 pb-8 border-b border-border-primary/60">
            {/* Corporate Profile */}
            <div className="space-y-4">
              <Link
                to="/"
                className="inline-flex items-center gap-2.5 select-none group rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
              >
                <img
                  src={activeLogo}
                  alt="CoreDock Lab"
                  className="h-8 w-auto object-contain"
                />
                <div className="flex flex-col select-none leading-none">
                  <span className="font-outfit font-bold tracking-widest text-text-primary text-xs uppercase">
                    COREDOCK
                  </span>
                  <div className="flex items-center gap-1 mt-0.5">
                    <div className="flex-grow h-[1px] bg-brand-primary min-w-[8px]"></div>
                    <span className="text-[8px] font-outfit font-bold tracking-widest text-brand-primary uppercase">
                      LAB
                    </span>
                    <div className="flex-grow h-[1px] bg-brand-primary min-w-[8px]"></div>
                  </div>
                </div>
              </Link>
              <p className="text-xs text-text-secondary leading-relaxed">
                {BRAND_CONFIG.description}
              </p>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="text-xs font-outfit font-bold tracking-wider text-text-primary uppercase mb-4">
                Explore
              </h4>
              <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs text-text-secondary">
                <li>
                  <Link to="/products" className="hover:text-brand-primary transition-colors">
                    Products
                  </Link>
                </li>
                <li>
                  <Link to="/products/apex-300" className="hover:text-brand-primary transition-colors">
                    APEX 300
                  </Link>
                </li>
                <li>
                  <Link to="/technology" className="hover:text-brand-primary transition-colors">
                    Technology
                  </Link>
                </li>
                <li>
                  <Link to="/materials" className="hover:text-brand-primary transition-colors">
                    Materials
                  </Link>
                </li>
                <li>
                  <Link to="/applications" className="hover:text-brand-primary transition-colors">
                    Applications
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-brand-primary transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/support" className="hover:text-brand-primary transition-colors">
                    Support
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-brand-primary transition-colors">
                    Request a Quote
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div className="space-y-3">
              <h4 className="text-xs font-outfit font-bold tracking-wider text-text-primary uppercase mb-4">
                Contact
              </h4>
              <div className="flex gap-2 text-xs text-text-secondary">
                <MapPin className="w-4 h-4 text-brand-primary flex-shrink-0" />
                <span>{BRAND_CONFIG.contact.address}</span>
              </div>
              <div className="flex gap-2 text-xs text-text-secondary">
                <Mail className="w-4 h-4 text-brand-primary flex-shrink-0" />
                <a
                  href={`mailto:${BRAND_CONFIG.contact.email}`}
                  className="hover:text-brand-primary transition-colors"
                >
                  {BRAND_CONFIG.contact.email}
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center text-[11px] text-text-muted gap-3">
            <div>© {new Date().getFullYear()} {BRAND_CONFIG.companyName}. All rights reserved.</div>
            <div className="flex gap-4">
              <Link to="/contact" className="hover:text-text-primary transition-colors">
                Enquiry &amp; Privacy Notice
              </Link>
              <Link to="/support" className="hover:text-text-primary transition-colors">
                Support &amp; Resources
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default RootLayout;
