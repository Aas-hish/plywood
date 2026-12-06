import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Calculator,
  Check,
  ShieldCheck,
} from 'lucide-react';
import { BRANDS, COMPANY, PRODUCTS } from '../data/companyData';
import { BlurFade, RevealText } from '../components/MotionPrimitives';

const CATEGORIES = ['All', 'Plywood', 'Block Board', 'Doors'];

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialBrand = searchParams.get('brand') || 'all';

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedBrand, setSelectedBrand] = useState(initialBrand);

  const [areaSqFt, setAreaSqFt] = useState(320);
  const [sheetSize, setSheetSize] = useState(32);

  const estimatedSheets = useMemo(() => {
    const raw = areaSqFt / sheetSize;
    return Math.ceil(raw * 1.08);
  }, [areaSqFt, sheetSize]);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const catMatch =
        selectedCategory === 'All' || p.category === selectedCategory;
      if (!catMatch) return false;
      if (selectedBrand === 'all') return true;
      const b = BRANDS.find((item) => item.id === selectedBrand);
      if (!b) return true;
      return (
        p.featuredBrand.toLowerCase().includes(b.name.toLowerCase()) ||
        p.category === 'Plywood'
      );
    });
  }, [selectedCategory, selectedBrand]);

  const handleBrandChange = (brandId) => {
    setSelectedBrand(brandId);
    if (brandId === 'all') {
      searchParams.delete('brand');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ brand: brandId });
    }
  };

  return (
    <div className="bg-[#FAF8F5]">
      {/* Page Header */}
      <section className="border-b border-[#E7E1D8] bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8C5320]">
                BIS Certified Range
              </p>
              <h1 className="font-serif text-4xl font-semibold tracking-tight text-[#1A1714] sm:text-6xl">
                <RevealText>Products &amp;</RevealText>{' '}
                <RevealText delay={0.1}>
                  <span className="italic font-normal text-[#1E3A2F]">
                    Specifications
                  </span>
                </RevealText>
              </h1>
              <p className="text-sm leading-relaxed text-[#595148] sm:text-base">
                {COMPANY.profile.ourProducts}
              </p>
            </div>

            <div className="text-xs text-[#595148]">
              <p className="font-semibold uppercase tracking-[0.16em] text-[#8C5320]">
                Brand Portfolio
              </p>
              <p className="mt-1 font-medium text-[#1A1714]">
                Libra · Virgo · Chorma · Shubh · Aatree
              </p>
            </div>
          </div>

          {/* Interactive Filters */}
          <div className="mt-10 flex flex-col gap-4 border-t border-[#E7E1D8] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    selectedCategory === cat
                      ? 'bg-[#1E3A2F] text-[#FAF8F5]'
                      : 'border border-[#E7E1D8] bg-[#FAF8F5] text-[#595148] hover:border-[#1A1714]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-[#595148]">Brand:</span>
              <button
                type="button"
                onClick={() => handleBrandChange('all')}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                  selectedBrand === 'all'
                    ? 'bg-[#1A1714] text-white'
                    : 'bg-[#F3EFEA] text-[#595148] hover:text-[#1A1714]'
                }`}
              >
                All
              </button>
              {BRANDS.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => handleBrandChange(b.id)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                    selectedBrand === b.id
                      ? 'bg-[#1A1714] text-white'
                      : 'bg-[#F3EFEA] text-[#595148] hover:text-[#1A1714]'
                  }`}
                >
                  {b.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="grid gap-8 md:grid-cols-2">
          {filteredProducts.map((product) => (
            <motion.div
              key={product.slug}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#E7E1D8] bg-white transition hover:border-[#1A1714]/30 hover:shadow-lg sm:flex-row"
            >
              <div className="flex h-72 w-full shrink-0 items-center justify-center bg-[#F6F3EE] p-6 sm:h-auto sm:w-56">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8C5320]">
                      {product.featuredBrand}
                    </span>
                    <span className="font-mono text-[10px] font-medium text-[#1E3A2F]">
                      {product.grade}
                    </span>
                  </div>
                  <h2 className="mt-1.5 font-serif text-2xl font-semibold text-[#1A1714]">
                    {product.name}
                  </h2>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#595148]">
                    {product.summary}
                  </p>

                  <div className="mt-4">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#595148]">
                      Thickness Options
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {product.thicknesses.map((t) => (
                        <span
                          key={t}
                          className="rounded border border-[#E7E1D8] bg-[#FAF8F5] px-2 py-0.5 font-mono text-[11px] text-[#1A1714]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#E7E1D8] pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E3A2F]">
                    <ShieldCheck className="h-4 w-4" /> BIS Standard
                  </span>
                  <Link
                    to={`/products/${product.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#1A1714] px-4 py-2 text-xs font-semibold text-[#FAF8F5] transition hover:bg-[#1E3A2F]"
                  >
                    Full Details <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Sheet Estimator */}
      <section className="border-t border-[#E7E1D8] bg-[#F3EFEA]/70 py-14 lg:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <BlurFade className="rounded-2xl border border-[#E7E1D8] bg-white p-7 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7 space-y-4">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8C5320]">
                  <Calculator className="h-4 w-4" /> Project Estimator
                </span>
                <h2 className="font-serif text-3xl font-semibold text-[#1A1714]">
                  Sheet Requirement Calculator
                </h2>
                <p className="text-xs leading-relaxed text-[#595148] sm:text-sm">
                  Estimate how many standard Shakambhari sheets your wardrobe,
                  paneling, or partition project needs (including an 8% trim
                  margin).
                </p>

                <div className="space-y-4 pt-2">
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-[#1A1714]">
                      <span>Project Surface Area</span>
                      <span className="font-mono text-[#1E3A2F]">
                        {areaSqFt} sq. ft.
                      </span>
                    </div>
                    <input
                      type="range"
                      min="40"
                      max="2000"
                      step="20"
                      value={areaSqFt}
                      onChange={(e) => setAreaSqFt(Number(e.target.value))}
                      className="mt-2 w-full accent-[#1E3A2F]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-[#1A1714]">
                      Standard Sheet Dimension
                    </label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {[
                        { label: '8×4 ft (32 sq.ft)', area: 32 },
                        { label: '7×4 ft (28 sq.ft)', area: 28 },
                        { label: '6×4 ft (24 sq.ft)', area: 24 },
                      ].map((opt) => (
                        <button
                          key={opt.area}
                          type="button"
                          onClick={() => setSheetSize(opt.area)}
                          className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                            sheetSize === opt.area
                              ? 'bg-[#1E3A2F] text-white'
                              : 'border border-[#E7E1D8] bg-[#FAF8F5] text-[#595148]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl bg-[#1A1714] p-7 text-[#FAF8F5]">
                  <p className="text-xs font-medium text-[#E5C287]">
                    Estimated Requirement
                  </p>
                  <p className="mt-3 font-serif text-5xl font-semibold text-white">
                    {estimatedSheets}{' '}
                    <span className="text-xl font-normal text-[#CFC8BE]">
                      Sheets
                    </span>
                  </p>
                  <ul className="mt-4 space-y-1.5 text-xs text-[#CFC8BE]">
                    <li className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-[#7AC19E]" />
                      Covers {areaSqFt} sq. ft. + 8% trim buffer
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-[#7AC19E]" />
                      Available in MR Ply, Commercial &amp; Block Board
                    </li>
                  </ul>
                  <a
                    href={`${COMPANY.whatsappUrl}?text=${encodeURIComponent(
                      `Hello Shakambhari Plywood, I need a quote for approximately ${estimatedSheets} sheets (${areaSqFt} sq.ft project).`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#E5C287] px-5 py-3 text-xs font-semibold text-[#1A1714] transition hover:bg-white"
                  >
                    Request Quote on WhatsApp <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </BlurFade>
        </div>
      </section>
    </div>
  );
}
