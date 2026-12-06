import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { BRANDS, COMPANY } from '../data/companyData';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#1A1714] text-[#FAF8F5]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C99346]/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="space-y-3">
              <Link to="/" className="inline-block">
                <img
                  src={COMPANY.images.logoFooter}
                  alt={COMPANY.name}
                  className="h-20 w-auto object-contain sm:h-24"
                />
              </Link>
              <p className="text-xs font-medium text-[#E5C287]">
                “{COMPANY.nepaliQuote}” — {COMPANY.englishQuote}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-[#CFC8BE]">
              Established in {COMPANY.establishedBS}, crafting BIS-compliant plywood,
              block boards, and architectural membrane doors delivered across{' '}
              <span className="text-white font-medium">50+ districts in Nepal</span>{' '}
              and <span className="text-white font-medium">India</span>.
            </p>

            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs text-[#7AC19E]">
              <ShieldCheck className="h-4 w-4" />
              <span>{COMPANY.certification} Manufacturing Standards</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C99346]">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-[#CFC8BE]">
              <li>
                <Link to="/" className="transition hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:text-white">
                  About & Leadership
                </Link>
              </li>
              <li>
                <Link to="/products" className="transition hover:text-white">
                  Products Catalog
                </Link>
              </li>
              <li>
                <Link to="/quality" className="transition hover:text-white">
                  Quality Assurance
                </Link>
              </li>
              <li>
                <Link to="/dealers" className="transition hover:text-white">
                  Dealer Network
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Our Brands */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C99346]">
              Our Brands
            </h4>
            <ul className="space-y-2.5 text-sm text-[#CFC8BE]">
              {BRANDS.map((b) => (
                <li key={b.id}>
                  <Link
                    to={`/products?brand=${b.id}`}
                    className="inline-flex items-center gap-1.5 transition hover:text-white"
                  >
                    <span>{b.name}</span>
                    <span className="text-[10px] text-white/40">• {b.badge}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C99346]">
              Factory & Head Office
            </h4>
            <div className="space-y-3 text-sm text-[#CFC8BE]">
              <a
                href={COMPANY.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-2.5 transition hover:text-white"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C99346]" />
                <span>
                  {COMPANY.address}
                  <span className="ml-1.5 inline-flex items-center text-xs text-[#E5C287]">
                    View Map <ArrowUpRight className="h-3 w-3" />
                  </span>
                </span>
              </a>

              <a
                href={`tel:${COMPANY.phoneRaw}`}
                className="flex items-center gap-2.5 transition hover:text-white"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#C99346]" />
                <span>{COMPANY.phone} (Call & WhatsApp)</span>
              </a>

              <a
                href={`mailto:${COMPANY.email}`}
                className="flex items-center gap-2.5 transition hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#C99346]" />
                <span>{COMPANY.email}</span>
              </a>
            </div>

            <div className="pt-2">
              <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/50">
                Connect With Us
              </p>
              <div className="flex flex-wrap gap-2">
                <a
                  href={COMPANY.socials.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white transition hover:border-[#C99346] hover:bg-[#C99346]/15"
                >
                  Facebook
                </a>
                <a
                  href={COMPANY.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white transition hover:border-[#C99346] hover:bg-[#C99346]/15"
                >
                  Instagram
                </a>
                <a
                  href={COMPANY.socials.tiktok}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white transition hover:border-[#C99346] hover:bg-[#C99346]/15"
                >
                  TikTok
                </a>
                <a
                  href={COMPANY.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-[#7AC19E]/40 bg-[#1E3A2F] px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-[#274d3e]"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/50 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-white/40">
            LIBRA • VIRGO • CHORMA • SHUBH • AATREE
          </p>
        </div>
      </div>
    </footer>
  );
}

