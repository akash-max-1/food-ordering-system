import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, ShoppingBag, Menu, X } from 'lucide-react';

export default function Navbar({ totalItems, onOpenCart, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [badgeKey, setBadgeKey] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (totalItems > 0) {
      setBadgeKey((prev) => prev + 1);
    }
  }, [totalItems]);

  const handleNavClick = (sectionId) => {
    setMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-orange-950/8 bg-[#FFF9F2]/90 shadow-sm backdrop-blur-md'
          : 'bg-[#FFF9F2]/75 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow-md shadow-orange-500/25 transition-transform duration-200 group-hover:scale-105">
            <Flame className="h-5 w-5" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg font-bold tracking-tight text-[#1F1814] sm:text-xl">
              Saffron &amp; Ember
            </span>
            <span className="text-[11px] font-medium tracking-wider text-orange-600 uppercase">
              Fresh Kitchen
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="text-sm font-semibold text-[#1F1814] transition-colors hover:text-orange-600"
          >
            Home
          </a>
          <a
            href="#menu"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('menu');
            }}
            className="text-sm font-semibold text-[#6B5B50] transition-colors hover:text-orange-600"
          >
            Menu
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            whileHover={{ scale: 1.02 }}
            onClick={onOpenCart}
            aria-label={`Open shopping cart with ${totalItems} items`}
            className="relative flex cursor-pointer items-center gap-2.5 rounded-full bg-[#1F1814] px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-stone-900/15 transition-colors hover:bg-orange-600"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Cart</span>
            <AnimatePresence mode="popLayout">
              <motion.span
                key={badgeKey}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 520, damping: 22 }}
                className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-bold ${
                  totalItems > 0
                    ? 'bg-orange-500 text-white'
                    : 'bg-white/15 text-white/90'
                }`}
              >
                {totalItems}
              </motion.span>
            </AnimatePresence>
          </motion.button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-stone-200 bg-white text-[#1F1814] transition-colors hover:border-orange-300 hover:text-orange-600 md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-orange-950/10 bg-[#FFF9F2] md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('home');
                }}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#1F1814] transition-colors hover:bg-orange-100/70 hover:text-orange-700"
              >
                Home
              </a>
              <a
                href="#menu"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('menu');
                }}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#6B5B50] transition-colors hover:bg-orange-100/70 hover:text-orange-700"
              >
                Menu
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
