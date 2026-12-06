import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  MapPin,
} from 'lucide-react';
import HeroSection from '../components/HeroSection';
import interiorJoinery from '../assets/generated/interior-joinery.jpg';
import {
  BRANDS,
  COMPANY,
  LEADERSHIP,
  PRODUCTS,
  STATS,
} from '../data/companyData';
import {
  BlurFade,
  CountUp,
  EASE_EDITORIAL,
  ParallaxImage,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';

export default function HomePage() {
  const [activeBrandId, setActiveBrandId] = useState(BRANDS[0].id);
  const activeBrand = BRANDS.find((b) => b.id === activeBrandId) || BRANDS[0];

  return (
    <div className="bg-[#FAF8F5]">
      {/* 1. Clean Architectural Hero */}
      <HeroSection />

      {/* 2. Minimalist Architectural Stats Bar */}
      <section className="border-b border-[#E7E1D8] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-[#E7E1D8] sm:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="bg-white px-4 py-6 sm:px-6 sm:py-10">
              <p className="font-serif text-2xl font-semibold tracking-tight text-[#1A1714] sm:text-4xl">
                <CountUp target={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-1 text-[11px] font-medium tracking-wide text-[#595148] sm:mt-1.5 sm:text-xs">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Product Collection */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <BlurFade className="flex flex-col justify-between gap-4 border-b border-[#E7E1D8] pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8C5320]">
              Product Portfolio
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1A1714] sm:text-5xl">
              Panels &amp; Doors
            </h2>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#1E3A2F] transition hover:text-[#8C5320]"
          >
            View All Specifications <ArrowRight className="h-4 w-4" />
          </Link>
        </BlurFade>

        <StaggerContainer className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((product) => (
            <StaggerItem key={product.slug}>
              <Link
                to={`/products/${product.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E7E1D8] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#1A1714]/30 hover:shadow-[0_20px_44px_-24px_rgba(26,23,20,0.16)]"
              >
                <div className="flex h-72 items-center justify-center bg-[#F6F3EE] p-6">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] font-medium text-[#8C5320]">
                      <span>{product.featuredBrand}</span>
                      <span className="font-mono text-[10px] text-[#595148]">
                        {product.grade}
                      </span>
                    </div>
                    <h3 className="mt-2 font-serif text-2xl font-semibold text-[#1A1714]">
                      {product.shortName}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#595148]">
                      {product.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#E7E1D8] pt-4 text-xs font-semibold text-[#1A1714]">
                    <span>{product.thicknesses.join(' · ')}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#1E3A2F] transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* 4. Five Signature Brands */}
      <section className="border-y border-[#E7E1D8] bg-[#F3EFEA]/60 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <BlurFade className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8C5320]">
                Our Brands
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1A1714] sm:text-5xl">
                Five Distinct Identities
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#595148]">
              {COMPANY.profile.premiumPlywood}
            </p>
          </BlurFade>

          {/* Clean Underline Brand Tabs */}
          <div className="no-scrollbar mt-8 flex flex-nowrap gap-2 overflow-x-auto border-b border-[#E7E1D8] pb-4 sm:mt-10 sm:flex-wrap">
            {BRANDS.map((brand) => {
              const isSelected = brand.id === activeBrand.id;
              return (
                <button
                  key={brand.id}
                  type="button"
                  onClick={() => setActiveBrandId(brand.id)}
                  className={`shrink-0 rounded-full px-5 py-2.5 text-xs font-semibold transition ${
                    isSelected
                      ? 'bg-[#1A1714] text-[#FAF8F5]'
                      : 'border border-[#E7E1D8] bg-white text-[#595148] hover:text-[#1A1714]'
                  }`}
                >
                  {brand.name}
                </button>
              );
            })}
          </div>

          <motion.div
            key={activeBrand.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
            className="mt-6 grid gap-8 rounded-2xl border border-[#E7E1D8] bg-white p-8 lg:grid-cols-12 lg:items-center lg:p-10"
          >
            <div className="lg:col-span-7 space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8C5320]">
                {activeBrand.subtitle} · {activeBrand.badge}
              </p>
              <h3 className="font-serif text-3xl font-semibold text-[#1A1714] sm:text-4xl">
                {activeBrand.name}{' '}
                <span className="italic font-normal text-[#595148]">
                  — “{activeBrand.tagline}”
                </span>
              </h3>
              <p className="text-sm leading-relaxed text-[#595148] sm:text-base">
                {activeBrand.description}
              </p>
            </div>

            <div className="lg:col-span-5 space-y-3 border-t border-[#E7E1D8] pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              {activeBrand.highlights.map((hl) => (
                <div
                  key={hl}
                  className="flex items-center gap-3 text-sm font-medium text-[#1A1714]"
                >
                  <Check className="h-4 w-4 shrink-0 text-[#1E3A2F]" />
                  <span>{hl}</span>
                </div>
              ))}
              <div className="pt-3">
                <Link
                  to={`/products?brand=${activeBrand.id}`}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#1E3A2F] hover:text-[#8C5320]"
                >
                  Browse {activeBrand.name} Range <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. Architectural Craftsmanship & Quality Split */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <ParallaxImage
              src={interiorJoinery}
              alt="Modern bespoke plywood kitchen and membrane door interior"
              className="aspect-[4/3] rounded-2xl border border-[#E7E1D8]"
            />
          </div>

          <BlurFade className="lg:col-span-6 space-y-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8C5320]">
              Quality &amp; Craftsmanship
            </p>
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#1A1714] sm:text-4xl">
              Consistent Standards for Builders, Architects &amp; Homes
            </h2>
            <p className="text-sm leading-relaxed text-[#595148] sm:text-base">
              {COMPANY.profile.qualityAssurance}
            </p>
            <p className="text-sm leading-relaxed text-[#595148] sm:text-base">
              {COMPANY.profile.whyChooseUs}
            </p>

            <div className="grid gap-6 border-t border-[#E7E1D8] pt-6 sm:grid-cols-2">
              <div>
                <h4 className="text-sm font-semibold text-[#1A1714]">
                  BIS Certified Grading
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[#595148]">
                  Careful timber selection, controlled moisture, and calibrated thickness.
                </p>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[#1A1714]">
                  50+ Districts &amp; India
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[#595148]">
                  Dependable dealer supply network from Bateshwar–5, Dhanusha.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/quality"
                className="inline-flex items-center gap-2 rounded-full border border-[#1A1714] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#1A1714] transition hover:bg-[#1A1714] hover:text-[#FAF8F5]"
              >
                Explore Quality Standards <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* 6. Dhanusha Manufacturing Campus */}
      <section className="border-y border-[#E7E1D8] bg-[#1E3A2F] py-16 text-[#FAF8F5] lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <BlurFade className="lg:col-span-5 space-y-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E5C287]">
                Manufacturing Campus
              </p>
              <h2 className="font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Produced in Dhanusha, Trusted Across Borders
              </h2>
              <p className="text-sm leading-relaxed text-[#DCE5DF]">
                {COMPANY.profile.commitment}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={COMPANY.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FAF8F5] px-5 py-3 text-xs font-semibold text-[#1A1714] transition hover:bg-[#E5C287]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#1E3A2F]" />
                  {COMPANY.address}
                </a>
                <Link
                  to="/dealers"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-xs font-semibold text-white transition hover:bg-white/10"
                >
                  Dealer Network
                </Link>
              </div>
            </BlurFade>

            <div className="lg:col-span-7">
              <BlurFade delay={0.1} className="overflow-hidden rounded-2xl border border-white/15">
                <img
                  src={COMPANY.images.factoryAerial}
                  alt="Aerial view of Shakambhari Plywood Industries factory in Bateshwar-5, Dhanusha, Nepal"
                  className="aspect-[16/10] w-full object-cover"
                />
              </BlurFade>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Leadership */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <BlurFade className="flex flex-col justify-between gap-4 border-b border-[#E7E1D8] pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8C5320]">
              Leadership
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1A1714] sm:text-5xl">
              Guided by Experience
            </h2>
          </div>
          <Link
            to="/about"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#1E3A2F] hover:text-[#8C5320]"
          >
            Company Profile &amp; Vision <ArrowRight className="h-4 w-4" />
          </Link>
        </BlurFade>

        <StaggerContainer className="mt-10 grid gap-8 md:grid-cols-2">
          {LEADERSHIP.map((leader) => (
            <StaggerItem key={leader.name}>
              <div className="group flex flex-col overflow-hidden rounded-2xl border border-[#E7E1D8] bg-white sm:flex-row">
                <div className="h-72 w-full shrink-0 overflow-hidden bg-[#F3EFEA] sm:h-auto sm:w-52">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8C5320]">
                      {leader.role}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1A1714]">
                      {leader.name}
                    </h3>
                    <blockquote className="mt-3 border-l-2 border-[#E7E1D8] pl-3.5 text-xs italic leading-relaxed text-[#595148]">
                      “{leader.quote}”
                    </blockquote>
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-[#595148]">
                    {leader.bio}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* 8. Clean Closing CTA */}
      <section className="border-t border-[#E7E1D8] bg-white py-16 lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8C5320]">
              Connect With Us
            </p>
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#1A1714] sm:text-4xl">
              Partner with Shakambhari Plywood Industries
            </h2>
            <p className="text-sm text-[#595148]">
              {COMPANY.profile.contactCopy}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={COMPANY.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#1E3A2F] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-[#162b23]"
            >
              WhatsApp Sales Desk <ArrowUpRight className="h-4 w-4" />
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#1A1714]/25 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#1A1714] transition hover:border-[#1A1714]"
            >
              Contact Form
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
