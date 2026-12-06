import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Layers,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import heroArchitecture from '../assets/generated/hero-architecture.jpg';
import interiorJoinery from '../assets/generated/interior-joinery.jpg';
import { BRANDS, COMPANY, PRODUCTS } from '../data/companyData';
import {
  BlurFade,
  EASE_EDITORIAL,
  RevealText,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';

const THICKNESS_GUIDANCE = {
  '4mm': 'Ideal for wardrobe backings, drawer bottoms, curved paneling & ceiling linings.',
  '6mm': 'Suited for wall cladding, decorative partitions, and light furniture backing.',
  '9mm': 'Balanced thickness for drawer sides, ceiling grids, and light shelving.',
  '12mm': 'Versatile panel for interior partitions, cabinet boxes, and study tables.',
  '15mm': 'Sturdy structural choice for kitchen carcasses, beds, and medium-load frames.',
  '18mm': 'Heavy-duty architectural standard for main wardrobe bodies, doors & countertops.',
  '19mm': 'Extra-rigid panel engineered for tall cupboard shutters and long-span furniture.',
  '25mm': 'Heavy structural block board thickness for dining tables, benches & wide shelves.',
  '30mm': 'Maximum-span structural board and heavy-duty architectural door core.',
  '32mm': 'Standard residential & commercial flush/membrane door thickness.',
  '35mm': 'Heavy-duty main entrance and acoustic architectural door thickness.',
};

export default function ProductDetailPage() {
  const { slug } = useParams();
  const product = PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];
  const otherProducts = PRODUCTS.filter((p) => p.slug !== product.slug);

  const [selectedThickness, setSelectedThickness] = useState(
    product.thicknesses[Math.min(3, product.thicknesses.length - 1)]
  );
  const [selectedSize, setSelectedSize] = useState(product.standardSizes[0]);
  const [selectedBrand, setSelectedBrand] = useState(product.featuredBrand);
  const [quantity, setQuantity] = useState(10);
  const [activeView, setActiveView] = useState('sheet'); // 'sheet' | 'interior'

  useEffect(() => {
    setSelectedThickness(
      product.thicknesses[Math.min(3, product.thicknesses.length - 1)]
    );
    setSelectedSize(product.standardSizes[0]);
    setSelectedBrand(product.featuredBrand);
    setActiveView('sheet');
  }, [product]);

  const contextPhoto =
    product.slug === 'membrane-door' || product.slug === 'mr-ply'
      ? interiorJoinery
      : heroArchitecture;

  const whatsappMessage = encodeURIComponent(
    `Hello Shakambhari Plywood Industries,\nI would like a quote for:\n• Product: ${product.name}\n• Brand/Line: ${selectedBrand}\n• Thickness: ${selectedThickness}\n• Size: ${selectedSize}\n• Quantity: ${quantity} sheets`
  );

  return (
    <div className="bg-[#FAF8F5]">
      {/* Breadcrumb + Quick Switcher Bar */}
      <div className="border-b border-[#E7E1D8] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-4 py-4 sm:flex-row sm:items-center sm:px-6">
          <nav className="flex items-center gap-2 text-xs text-[#595148]">
            <Link to="/" className="hover:text-[#1A1714]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link to="/products" className="hover:text-[#1A1714]">
              Products
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-[#1A1714]">
              {product.shortName}
            </span>
          </nav>

          <div className="no-scrollbar flex flex-nowrap items-center gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:pb-0">
            {PRODUCTS.map((p) => (
              <Link
                key={p.slug}
                to={`/products/${p.slug}`}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-[11px] font-medium transition ${
                  p.slug === product.slug
                    ? 'bg-[#1A1714] text-[#FAF8F5]'
                    : 'bg-[#F3EFEA] text-[#595148] hover:text-[#1A1714]'
                }`}
              >
                {p.shortName}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Main Product Showcase & Configurator */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left Sticky Visual Gallery */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <div className="overflow-hidden rounded-2xl border border-[#E7E1D8] bg-[#F6F3EE]">
              <div className="relative flex h-[300px] items-center justify-center p-5 sm:h-[460px] sm:p-6">
                <AnimatePresence mode="wait">
                  {activeView === 'sheet' ? (
                    <motion.img
                      key={`${product.slug}-sheet`}
                      src={product.image}
                      alt={product.name}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <motion.img
                      key={`${product.slug}-interior`}
                      src={contextPhoto}
                      alt={`${product.name} in architectural interior`}
                      initial={{ opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                      className="h-full w-full rounded-xl object-cover"
                    />
                  )}
                </AnimatePresence>
              </div>

              {/* View Toggle Strip */}
              <div className="flex items-center justify-between border-t border-[#E7E1D8] bg-white px-4 py-3">
                <span className="font-mono text-[11px] font-medium text-[#1E3A2F]">
                  {product.grade}
                </span>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setActiveView('sheet')}
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                      activeView === 'sheet'
                        ? 'bg-[#1E3A2F] text-white'
                        : 'bg-[#FAF8F5] text-[#595148] hover:text-[#1A1714]'
                    }`}
                  >
                    Product Sheet
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveView('interior')}
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                      activeView === 'interior'
                        ? 'bg-[#1E3A2F] text-white'
                        : 'bg-[#FAF8F5] text-[#595148] hover:text-[#1A1714]'
                    }`}
                  >
                    Interior View
                  </button>
                </div>
              </div>
            </div>

            {/* Available Across SPI Brands */}
            <div className="rounded-2xl border border-[#E7E1D8] bg-white p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8C5320]">
                Shakambhari Brand Portfolio
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {BRANDS.map((b) => (
                  <span
                    key={b.id}
                    className="rounded-full border border-[#E7E1D8] bg-[#FAF8F5] px-3 py-1 text-xs font-medium text-[#1A1714]"
                  >
                    {b.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Product Specifications & Configurator */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3 border-b border-[#E7E1D8] pb-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8C5320]">
                {product.featuredBrand} · {COMPANY.certification}
              </p>
              <h1 className="font-serif text-4xl font-semibold tracking-tight text-[#1A1714] sm:text-5xl">
                <RevealText>{product.name}</RevealText>
              </h1>
              <p className="text-sm leading-relaxed text-[#595148] sm:text-base">
                {product.summary}
              </p>
            </div>

            {/* 3 Quick Assurance Highlights */}
            <div className="grid grid-cols-3 divide-x divide-[#E7E1D8] rounded-2xl border border-[#E7E1D8] bg-white py-4">
              <div className="px-4">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#595148]">
                  Standard
                </p>
                <p className="mt-1 text-xs font-semibold text-[#1A1714] sm:text-sm">
                  {product.grade}
                </p>
              </div>
              <div className="px-4">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#595148]">
                  Protection
                </p>
                <p className="mt-1 text-xs font-semibold text-[#1E3A2F] sm:text-sm">
                  Termite Shield
                </p>
              </div>
              <div className="px-4">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#595148]">
                  Supply
                </p>
                <p className="mt-1 text-xs font-semibold text-[#1A1714] sm:text-sm">
                  50+ Districts
                </p>
              </div>
            </div>

            {/* Interactive Order / Spec Configurator */}
            <div className="space-y-6 rounded-2xl border border-[#E7E1D8] bg-white p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-[#E7E1D8] pb-4">
                <h2 className="font-serif text-2xl font-semibold text-[#1A1714]">
                  Configure Your Specification
                </h2>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#1E3A2F]">
                  <ShieldCheck className="h-4 w-4" /> BIS Quality
                </span>
              </div>

              {/* Thickness Selector + Live Guidance */}
              <div>
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#1A1714]">
                    1. Thickness
                  </p>
                  <span className="font-mono text-xs font-semibold text-[#1E3A2F]">
                    {selectedThickness}
                  </span>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {product.thicknesses.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setSelectedThickness(t)}
                      className={`rounded-full px-4 py-2 font-mono text-xs font-medium transition ${
                        selectedThickness === t
                          ? 'bg-[#1E3A2F] text-white'
                          : 'border border-[#E7E1D8] bg-[#FAF8F5] text-[#1A1714] hover:border-[#1E3A2F]'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                {THICKNESS_GUIDANCE[selectedThickness] && (
                  <p className="mt-2.5 text-xs text-[#595148]">
                    <span className="font-semibold text-[#8C5320]">
                      Recommended Use:
                    </span>{' '}
                    {THICKNESS_GUIDANCE[selectedThickness]}
                  </p>
                )}
              </div>

              {/* Dimension + Quantity */}
              <div className="grid gap-5 sm:grid-cols-12">
                <div className="sm:col-span-8">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#1A1714]">
                    2. Standard Dimensions
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {product.standardSizes.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSelectedSize(s)}
                        className={`rounded-full px-4 py-2 font-mono text-xs font-medium transition ${
                          selectedSize === s
                            ? 'bg-[#1A1714] text-white'
                            : 'border border-[#E7E1D8] bg-[#FAF8F5] text-[#1A1714] hover:border-[#1A1714]'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="sm:col-span-4">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#1A1714]">
                    3. Est. Qty (Sheets)
                  </label>
                  <div className="mt-2.5 flex items-center rounded-full border border-[#E7E1D8] bg-[#FAF8F5] px-3 py-1">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 5))}
                      className="px-2 text-sm font-semibold text-[#595148] hover:text-[#1A1714]"
                    >
                      −
                    </button>
                    <input
                      type="number"
                      min="1"
                      value={quantity}
                      onChange={(e) =>
                        setQuantity(Math.max(1, Number(e.target.value) || 1))
                      }
                      className="w-full bg-transparent text-center font-mono text-base font-semibold text-[#1A1714] focus:outline-none sm:text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 5)}
                      className="px-2 text-sm font-semibold text-[#595148] hover:text-[#1A1714]"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <a
                  href={`${COMPANY.whatsappUrl}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1E3A2F] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.1em] text-white transition hover:bg-[#162b23]"
                >
                  Get Quote on WhatsApp ({quantity} × {selectedThickness})
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={`tel:${COMPANY.phoneRaw}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#1A1714]/25 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#1A1714] transition hover:border-[#1A1714]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Call Desk
                </a>
              </div>
            </div>

            {/* Technical Datasheet */}
            <BlurFade className="rounded-2xl border border-[#E7E1D8] bg-white p-6 sm:p-8">
              <div className="flex items-center gap-2 border-b border-[#E7E1D8] pb-4">
                <Layers className="h-4 w-4 text-[#8C5320]" />
                <h2 className="font-serif text-2xl font-semibold text-[#1A1714]">
                  Technical Datasheet
                </h2>
              </div>
              <dl className="divide-y divide-[#E7E1D8]">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-center"
                  >
                    <dt className="text-xs font-medium text-[#595148]">
                      {spec.label}
                    </dt>
                    <dd className="text-sm font-semibold text-[#1A1714]">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </BlurFade>

            {/* Ideal Applications */}
            <BlurFade className="rounded-2xl border border-[#E7E1D8] bg-[#F3EFEA]/70 p-6 sm:p-8">
              <h3 className="font-serif text-2xl font-semibold text-[#1A1714]">
                Recommended Applications
              </h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {product.applications.map((app) => (
                  <div
                    key={app}
                    className="flex items-center gap-2.5 rounded-xl border border-[#E7E1D8] bg-white px-4 py-3 text-xs font-semibold text-[#1A1714]"
                  >
                    <Check className="h-4 w-4 shrink-0 text-[#1E3A2F]" />
                    {app}
                  </div>
                ))}
              </div>
            </BlurFade>

            {/* Factory Origin Note */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E7E1D8] bg-white px-6 py-4 text-xs text-[#595148]">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#8C5320]" />
                Manufactured at {COMPANY.address} · Delivered to 50+ Districts &amp; India
              </span>
              <Link
                to="/dealers"
                className="font-semibold text-[#1E3A2F] hover:underline"
              >
                Find or Become a Dealer →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products Section */}
      <section className="border-t border-[#E7E1D8] bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-3 border-b border-[#E7E1D8] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8C5320]">
                Continue Exploring
              </p>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-[#1A1714]">
                Other SPI Products
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#1E3A2F] hover:text-[#8C5320]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> All Products &amp; Calculator
            </Link>
          </div>

          <StaggerContainer className="mt-8 grid gap-6 sm:grid-cols-3">
            {otherProducts.map((item) => (
              <StaggerItem key={item.slug}>
                <Link
                  to={`/products/${item.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E7E1D8] bg-[#FAF8F5] transition hover:-translate-y-1 hover:border-[#1A1714]/30 hover:bg-white"
                >
                  <div className="flex h-56 items-center justify-center bg-[#F3EFEA] p-5">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-[11px] font-medium text-[#8C5320]">
                        {item.featuredBrand}
                      </p>
                      <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1A1714]">
                        {item.shortName}
                      </h3>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-[#E7E1D8] pt-3 text-xs font-semibold text-[#1E3A2F]">
                      <span>{item.grade}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </div>
  );
}
