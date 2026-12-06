import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import heroArchitecture from '../assets/generated/hero-architecture.jpg';
import interiorJoinery from '../assets/generated/interior-joinery.jpg';
import { COMPANY } from '../data/companyData';
import { EASE_EDITORIAL, RevealText } from './MotionPrimitives';

const HERO_SLIDES = [
  {
    id: 'living',
    src: heroArchitecture,
    alt: 'Modern architectural living room paneled with engineered hardwood plywood',
    title: 'Architectural Wall Paneling & Cabinetry',
    subtitle: 'Libra & Chorma Series · Smooth Calibrated Finish',
  },
  {
    id: 'joinery',
    src: interiorJoinery,
    alt: 'Contemporary kitchen joinery and teak membrane door interior',
    title: 'Moisture-Resistant Joinery & Membrane Doors',
    subtitle: 'MR Ply & Libra Doors · Engineered for Humid Climates',
  },
  {
    id: 'campus',
    src: COMPANY.images.factoryAerial,
    alt: 'Aerial view of Shakambhari Plywood Industries factory in Bateshwar-5, Dhanusha, Nepal',
    title: 'Bateshwar–5 Production Campus, Dhanusha',
    subtitle: 'Supplying 50+ Districts in Nepal & India Since 2075 BS',
  },
];

const SLIDE_DURATION = 5500;

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const touchStartX = useRef(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, []);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      setActiveSlide((prev) =>
        delta < 0
          ? (prev + 1) % HERO_SLIDES.length
          : (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
      );
    }
  };

  const current = HERO_SLIDES[activeSlide];

  return (
    <section className="border-b border-[#E7E1D8] bg-[#FAF8F5]">
      <div className="mx-auto max-w-7xl px-4 pt-7 pb-10 sm:px-6 sm:pt-12 sm:pb-14 lg:pt-16 lg:pb-20">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
          {/* Left: Clean Editorial Typography */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-7">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
              className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8C5320] sm:text-[11px]"
            >
              Est. {COMPANY.establishedBS} · {COMPANY.certification} · Nepal &amp; India
            </motion.p>

            <div className="space-y-3 sm:space-y-4">
              <h1 className="font-serif text-[2.25rem] font-semibold leading-[1.06] tracking-tight text-[#1A1714] sm:text-5xl xl:text-[3.75rem]">
                <RevealText delay={0.04}>Engineered Timber</RevealText>
                <br />
                <RevealText delay={0.14}>
                  for{' '}
                  <span className="italic font-normal text-[#1E3A2F]">
                    Modern Spaces.
                  </span>
                </RevealText>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.55, ease: EASE_EDITORIAL }}
                className="text-sm font-medium text-[#1A1714]/85 sm:text-base"
              >
                “{COMPANY.nepaliQuote}”{' '}
                <span className="mt-1 block text-[11px] font-normal uppercase tracking-[0.16em] text-[#595148] sm:mt-0 sm:ml-2 sm:inline sm:text-xs">
                  — {COMPANY.tagline}
                </span>
              </motion.p>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.6, ease: EASE_EDITORIAL }}
              className="max-w-md text-sm leading-relaxed text-[#595148] sm:text-[15px]"
            >
              {COMPANY.name} crafts BIS-certified MR Ply, Commercial Plywood,
              Block Boards, and Membrane Doors across Libra, Virgo, Chorma,
              Shubh &amp; Aatree — trusted across more than 50 districts in
              Nepal and India.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6, ease: EASE_EDITORIAL }}
              className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5"
            >
              <Link
                to="/products"
                className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#1E3A2F] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF8F5] transition hover:bg-[#162b23] sm:w-auto"
              >
                Explore Products
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                to="/dealers"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#1A1714]/25 bg-transparent px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#1A1714] transition hover:border-[#1A1714] hover:bg-white sm:w-auto"
              >
                Become a Dealer
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.55 }}
              className="flex items-center gap-2 pt-1 text-xs text-[#595148]"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#8C5320]" />
              <span>{COMPANY.address}</span>
            </motion.div>
          </div>

          {/* Right: Touch-Swipeable Architectural Gallery Frame */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.75, ease: EASE_EDITORIAL }}
            className="lg:col-span-7"
          >
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#EAE4DC] shadow-[0_24px_60px_-28px_rgba(26,23,20,0.22)] sm:aspect-[16/11]"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.id}
                  src={current.src}
                  alt={current.alt}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    opacity: { duration: 0.65, ease: EASE_EDITORIAL },
                    scale: { duration: 5.5, ease: 'linear' },
                  }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
            </div>

            {/* Slide Switcher Below Image */}
            <div className="mt-3.5 flex flex-col justify-between gap-3 border-t border-[#E7E1D8] pt-3.5 sm:mt-4 sm:flex-row sm:items-center sm:pt-4">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[#1A1714]">
                  {current.title}
                </p>
                <p className="truncate text-xs text-[#595148]">
                  {current.subtitle}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-3">
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeSlide;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      className="group flex flex-col items-start gap-1.5 py-2 pr-1 text-left focus:outline-none"
                      aria-label={`View slide ${idx + 1}: ${slide.title}`}
                    >
                      <span
                        className={`font-mono text-[11px] font-medium transition-colors ${
                          isActive
                            ? 'text-[#1A1714]'
                            : 'text-[#595148]/60 group-hover:text-[#1A1714]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span className="relative block h-[2px] w-12 overflow-hidden bg-[#E7E1D8] sm:w-10">
                        {isActive && (
                          <motion.span
                            key={`progress-${activeSlide}`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{
                              duration: SLIDE_DURATION / 1000,
                              ease: 'linear',
                            }}
                            style={{ transformOrigin: 'left' }}
                            className="absolute inset-0 bg-[#1E3A2F]"
                          />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
