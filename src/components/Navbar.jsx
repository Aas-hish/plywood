import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Phone, ArrowUpRight } from 'lucide-react';
import { COMPANY } from '../data/companyData';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/products', label: 'Products' },
  { to: '/quality', label: 'Quality' },
  { to: '/dealers', label: 'Dealers' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#E7E1D8] bg-[#FAF8F5]/95 backdrop-blur-md shadow-[0_8px_24px_-16px_rgba(26,23,20,0.08)]'
          : 'border-b border-[#E7E1D8]/80 bg-[#FAF8F5]/90 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6">
        <Link to="/" className="group flex items-center">
          <img
            src={COMPANY.images.logo}
            alt={COMPANY.name}
            className="h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02] sm:h-14"
          />
        </Link>

        {/* Clean Minimal Desktop Links */}
        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-[13px] font-medium transition-colors ${
                  isActive
                    ? 'text-[#1E3A2F]'
                    : 'text-[#595148] hover:text-[#1A1714]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#1E3A2F]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <a
            href={`tel:${COMPANY.phoneRaw}`}
            className="hidden items-center gap-1.5 text-xs font-medium text-[#595148] transition hover:text-[#1A1714] xl:inline-flex"
          >
            <Phone className="h-3.5 w-3.5 text-[#8C5320]" />
            {COMPANY.phone}
          </a>

          <a
            href={COMPANY.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1.5 rounded-full bg-[#1A1714] px-5 py-2.5 text-xs font-semibold text-[#FAF8F5] transition hover:bg-[#1E3A2F] sm:inline-flex"
          >
            Get Quote
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E7E1D8] bg-white text-[#1A1714] lg:hidden"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#E7E1D8] bg-[#FAF8F5] lg:hidden"
          >
            <div className="space-y-1.5 px-4 py-5">
              {NAV_LINKS.map((item, idx) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04, duration: 0.25 }}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                        isActive
                          ? 'bg-[#1E3A2F] text-[#FAF8F5]'
                          : 'text-[#1A1714] hover:bg-[#F3EFEA]'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-45" />
                  </NavLink>
                </motion.div>
              ))}
              <div className="grid grid-cols-2 gap-2.5 pt-3">
                <a
                  href={`tel:${COMPANY.phoneRaw}`}
                  className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#E7E1D8] bg-white px-4 py-2.5 text-xs font-semibold text-[#1A1714]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#8C5320]" />
                  Call Us
                </a>
                <a
                  href={COMPANY.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#1A1714] px-4 py-2.5 text-xs font-semibold text-[#FAF8F5]"
                >
                  WhatsApp
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
