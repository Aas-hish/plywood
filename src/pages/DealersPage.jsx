import React, { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Globe,
  MapPin,
  PackageCheck,
  Store,
  Truck,
} from 'lucide-react';
import { COMPANY } from '../data/companyData';
import { BlurFade, RevealText } from '../components/MotionPrimitives';

const COVERAGE_ZONES = [
  {
    region: 'Madhesh & Eastern Nepal',
    hubs: 'Janakpur, Dhanusha, Birgunj, Biratnagar, Itahari, Lahan, Rajbiraj, Bardibas',
    transit: 'Same-Day / 24h Dispatch',
  },
  {
    region: 'Bagmati & Central Hills',
    hubs: 'Kathmandu Valley, Lalitpur, Bhaktapur, Hetauda, Chitwan, Dhulikhel, Nuwakot',
    transit: '24–48h Express Freight',
  },
  {
    region: 'Gandaki, Lumbini & West Nepal',
    hubs: 'Pokhara, Butwal, Bhairahawa, Nepalgunj, Dang, Dhangadhi, Surkhet',
    transit: 'Scheduled Trunk Delivery',
  },
  {
    region: 'India Cross-Border Supply',
    hubs: 'Bihar, Uttar Pradesh, Border Trade Corridors & Regional Distributors',
    transit: 'Direct Factory Export Dispatch',
  },
];

export default function DealersPage() {
  const [form, setForm] = useState({
    businessName: '',
    ownerName: '',
    phone: '',
    cityDistrict: '',
    interest: 'Full Brand Portfolio (Libra, Virgo, Chorma, Shubh, Aatree)',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappDealerMsg = encodeURIComponent(
    `Dealership Inquiry - Shakambhari Plywood:\nBusiness: ${form.businessName || 'New Partner'}\nContact: ${form.ownerName || '-'}\nPhone: ${form.phone || '-'}\nLocation: ${form.cityDistrict || '-'}\nInterest: ${form.interest}`
  );

  return (
    <div className="bg-[#FAF8F5]">
      {/* Header */}
      <section className="border-b border-[#E6DFD6] bg-white/75 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E6DFD6] bg-[#FAF8F5] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#9A5B25]">
              <Globe className="h-3.5 w-3.5" /> 50+ Districts in Nepal &amp; India
            </span>
            <h1 className="font-serif text-4xl font-semibold tracking-tight text-[#1A1714] sm:text-6xl">
              <RevealText>Distribution &amp;</RevealText>{' '}
              <RevealText delay={0.12}>
                <span className="italic font-medium text-[#1E3A2F]">
                  Dealer Network
                </span>
              </RevealText>
            </h1>
            <p className="text-sm leading-relaxed text-[#4F473E] sm:text-base">
              Serving hardware retailers, timber merchants, interior contractors,
              and architects across more than 50 districts in Nepal as well as
              partner markets in India.
            </p>
          </div>
        </div>
      </section>

      {/* Regional Reach Cards */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="grid gap-6 md:grid-cols-2">
          {COVERAGE_ZONES.map((zone) => (
            <BlurFade key={zone.region}>
              <div className="h-full rounded-3xl border border-[#E6DFD6] bg-white p-7 shadow-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E3A2F]">
                    <MapPin className="h-4 w-4 text-[#9A5B25]" />
                    {zone.region}
                  </span>
                  <span className="rounded-full bg-[#F3EFEA] px-3 py-1 font-mono text-[10px] font-semibold text-[#1A1714]">
                    {zone.transit}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#4F473E]">
                  {zone.hubs}
                </p>
              </div>
            </BlurFade>
          ))}
        </div>

        {/* Partner Advantages + Application Form */}
        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <BlurFade className="lg:col-span-5 space-y-6">
            <h2 className="font-serif text-3xl font-semibold text-[#1A1714]">
              Why Partner With SPI?
            </h2>
            <div className="space-y-4">
              {[
                {
                  icon: Store,
                  title: '5 High-Demand Brands Under One Roof',
                  desc: 'Stock Libra, Virgo, Chorma, Shubh, and Aatree to serve luxury, mid-market, and contractor segments effortlessly.',
                },
                {
                  icon: Truck,
                  title: 'Reliable Dhanusha Dispatch Logistics',
                  desc: 'Strategic Terai highway access in Bateshwar-5 ensures rapid turnarounds across Nepal and cross-border India.',
                },
                {
                  icon: PackageCheck,
                  title: 'Consistent BIS Grading & Merchandising',
                  desc: 'Every sheet carries crisp brand stamping, uniform thickness, and dependable post-sale support.',
                },
              ].map((adv) => {
                const Icon = adv.icon;
                return (
                  <div
                    key={adv.title}
                    className="flex gap-4 rounded-2xl border border-[#E6DFD6] bg-white p-5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1E3A2F]/10 text-[#1E3A2F]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[#1A1714]">
                        {adv.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#4F473E]">
                        {adv.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </BlurFade>

          <BlurFade delay={0.1} className="lg:col-span-7">
            <div className="rounded-3xl border border-[#E6DFD6] bg-white p-7 sm:p-9 shadow-sm">
              <h2 className="font-serif text-3xl font-semibold text-[#1A1714]">
                Apply for Authorized Dealership
              </h2>
              <p className="mt-1.5 text-xs text-[#4F473E]">
                Submit your business details or send them directly to our sales
                desk via WhatsApp.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-2xl border border-[#1E3A2F]/30 bg-[#1E3A2F]/5 p-6 text-center space-y-3">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#1E3A2F]" />
                  <h3 className="font-serif text-2xl font-semibold text-[#1A1714]">
                    Application Prepared!
                  </h3>
                  <p className="text-xs text-[#4F473E]">
                    Thank you, {form.ownerName || 'Partner'}. Click below to
                    send your dealership application directly to our MD &amp;
                    distribution team on WhatsApp for priority onboarding.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <a
                      href={`${COMPANY.whatsappUrl}?text=${whatsappDealerMsg}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#1E3A2F] px-6 py-3 text-xs font-semibold text-white"
                    >
                      Send via WhatsApp Now <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="rounded-full border border-[#E6DFD6] px-5 py-3 text-xs font-semibold text-[#4F473E]"
                    >
                      Edit Details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="text-xs font-semibold text-[#1A1714]">
                        Firm / Hardware Store Name
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="e.g., Everest Timber & Hardware"
                        value={form.businessName}
                        onChange={(e) =>
                          setForm({ ...form, businessName: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-xl border border-[#E6DFD6] bg-[#FAF8F5] px-4 py-2.5 text-base text-[#1A1714] focus:border-[#1E3A2F] focus:outline-none sm:text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-[#1A1714]">
                        Contact Person
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="Full Name"
                        value={form.ownerName}
                        onChange={(e) =>
                          setForm({ ...form, ownerName: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-xl border border-[#E6DFD6] bg-[#FAF8F5] px-4 py-2.5 text-base text-[#1A1714] focus:border-[#1E3A2F] focus:outline-none sm:text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="text-xs font-semibold text-[#1A1714]">
                        Phone / WhatsApp Number
                      </label>
                      <input
                        required
                        type="tel"
                        placeholder="+977 98XXXXXXXX"
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-xl border border-[#E6DFD6] bg-[#FAF8F5] px-4 py-2.5 text-base text-[#1A1714] focus:border-[#1E3A2F] focus:outline-none sm:text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-[#1A1714]">
                        City &amp; District (Nepal / India)
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="e.g., Kathmandu / Janakpur / Patna"
                        value={form.cityDistrict}
                        onChange={(e) =>
                          setForm({ ...form, cityDistrict: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-xl border border-[#E6DFD6] bg-[#FAF8F5] px-4 py-2.5 text-base text-[#1A1714] focus:border-[#1E3A2F] focus:outline-none sm:text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-[#1A1714]">
                      Product Line Interest
                    </label>
                    <select
                      value={form.interest}
                      onChange={(e) =>
                        setForm({ ...form, interest: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#E6DFD6] bg-[#FAF8F5] px-4 py-2.5 text-base text-[#1A1714] focus:border-[#1E3A2F] focus:outline-none sm:text-sm"
                    >
                      <option>
                        Full Brand Portfolio (Libra, Virgo, Chorma, Shubh, Aatree)
                      </option>
                      <option>Libra Premium Plywood &amp; Membrane Doors</option>
                      <option>Virgo Commercial Plywood &amp; Block Board</option>
                      <option>Bulk Project / Builder Supply</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#1E3A2F] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#152a22]"
                  >
                    Submit Dealership Inquiry
                  </button>
                </form>
              )}
            </div>
          </BlurFade>
        </div>
      </section>
    </div>
  );
}

