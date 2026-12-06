import React, { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { COMPANY } from '../data/companyData';
import { BlurFade, RevealText } from '../components/MotionPrimitives';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    subject: 'Product Quote & Price List',
    message: '',
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  const whatsappBody = encodeURIComponent(
    `Hello Shakambhari Plywood Industries,\nName: ${form.name}\nPhone: ${form.phone}\nTopic: ${form.subject}\nMessage: ${form.message}`
  );

  return (
    <div className="bg-[#FAF8F5]">
      {/* Header */}
      <section className="border-b border-[#E6DFD6] bg-white/75 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E6DFD6] bg-[#FAF8F5] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#9A5B25]">
              Connect With Us
            </span>
            <h1 className="font-serif text-4xl font-semibold tracking-tight text-[#1A1714] sm:text-6xl">
              <RevealText>Let’s Build</RevealText>{' '}
              <RevealText delay={0.12}>
                <span className="italic font-medium text-[#1E3A2F]">
                  Together
                </span>
              </RevealText>
            </h1>
            <p className="text-sm leading-relaxed text-[#4F473E] sm:text-base">
              {COMPANY.profile.contactCopy}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Contact Details */}
          <BlurFade className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl border border-[#E6DFD6] bg-white p-7 shadow-sm space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A5B25]">
                  Factory &amp; Corporate Desk
                </p>
                <h2 className="mt-1 font-serif text-2xl font-semibold text-[#1A1714]">
                  {COMPANY.name}
                </h2>
              </div>

              <div className="space-y-4 text-sm">
                <a
                  href={COMPANY.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3.5 rounded-2xl border border-[#E6DFD6] bg-[#FAF8F5] p-4 transition hover:border-[#9A5B25]"
                >
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#9A5B25]" />
                  <div>
                    <p className="font-semibold text-[#1A1714]">
                      {COMPANY.address}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-[#1E3A2F]">
                      Open Google Maps Directions →
                    </p>
                  </div>
                </a>

                <a
                  href={`tel:${COMPANY.phoneRaw}`}
                  className="flex items-center gap-3.5 rounded-2xl border border-[#E6DFD6] bg-[#FAF8F5] p-4 transition hover:border-[#1E3A2F]"
                >
                  <Phone className="h-5 w-5 shrink-0 text-[#1E3A2F]" />
                  <div>
                    <p className="font-semibold text-[#1A1714]">
                      {COMPANY.phone}
                    </p>
                    <p className="text-xs text-[#4F473E]">
                      Direct Sales &amp; Support Line
                    </p>
                  </div>
                </a>

                <a
                  href={COMPANY.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3.5 rounded-2xl border border-[#1E3A2F]/30 bg-[#1E3A2F]/5 p-4 transition hover:bg-[#1E3A2F]/10"
                >
                  <MessageCircle className="h-5 w-5 shrink-0 text-[#1E3A2F]" />
                  <div>
                    <p className="font-semibold text-[#1E3A2F]">
                      WhatsApp Business Chat
                    </p>
                    <p className="text-xs text-[#4F473E]">
                      Instant quotes, catalog PDF &amp; dealer support
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-center gap-3.5 rounded-2xl border border-[#E6DFD6] bg-[#FAF8F5] p-4 transition hover:border-[#9A5B25]"
                >
                  <Mail className="h-5 w-5 shrink-0 text-[#9A5B25]" />
                  <div>
                    <p className="font-semibold text-[#1A1714]">
                      {COMPANY.email}
                    </p>
                    <p className="text-xs text-[#4F473E]">
                      Official Email Inquiry
                    </p>
                  </div>
                </a>
              </div>

              <div className="border-t border-[#E6DFD6] pt-5">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#4F473E]">
                  Official Social Channels
                </p>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={COMPANY.socials.facebook}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-[#E6DFD6] bg-[#FAF8F5] px-4 py-2 text-xs font-semibold text-[#1A1714] transition hover:border-[#1A1714]"
                  >
                    Facebook <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={COMPANY.socials.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-[#E6DFD6] bg-[#FAF8F5] px-4 py-2 text-xs font-semibold text-[#1A1714] transition hover:border-[#1A1714]"
                  >
                    Instagram <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={COMPANY.socials.tiktok}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-[#E6DFD6] bg-[#FAF8F5] px-4 py-2 text-xs font-semibold text-[#1A1714] transition hover:border-[#1A1714]"
                  >
                    TikTok <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </BlurFade>

          {/* Inquiry Form */}
          <BlurFade delay={0.1} className="lg:col-span-7">
            <div className="rounded-3xl border border-[#E6DFD6] bg-white p-7 sm:p-10 shadow-sm">
              <h2 className="font-serif text-3xl font-semibold text-[#1A1714]">
                Send an Inquiry
              </h2>
              <p className="mt-1.5 text-xs text-[#4F473E]">
                Share your plywood requirements, architectural project specs, or
                dealership questions.
              </p>

              {sent ? (
                <div className="mt-6 rounded-2xl border border-[#1E3A2F]/30 bg-[#1E3A2F]/5 p-7 text-center space-y-3">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#1E3A2F]" />
                  <h3 className="font-serif text-2xl font-semibold text-[#1A1714]">
                    Message Ready to Dispatch
                  </h3>
                  <p className="text-xs text-[#4F473E]">
                    Thank you, {form.name}. Connect directly on WhatsApp with
                    your message pre-filled for an immediate response from our
                    team.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <a
                      href={`${COMPANY.whatsappUrl}?text=${whatsappBody}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#1E3A2F] px-6 py-3 text-xs font-semibold text-white"
                    >
                      Open in WhatsApp <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSent(false)}
                      className="rounded-full border border-[#E6DFD6] px-5 py-3 text-xs font-semibold text-[#4F473E]"
                    >
                      Send Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="text-xs font-semibold text-[#1A1714]">
                        Your Name
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="Full Name"
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-xl border border-[#E6DFD6] bg-[#FAF8F5] px-4 py-3 text-base text-[#1A1714] focus:border-[#1E3A2F] focus:outline-none sm:text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-[#1A1714]">
                        Phone / WhatsApp
                      </label>
                      <input
                        required
                        type="tel"
                        placeholder="+977 98XXXXXXXX"
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-xl border border-[#E6DFD6] bg-[#FAF8F5] px-4 py-3 text-base text-[#1A1714] focus:border-[#1E3A2F] focus:outline-none sm:text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-[#1A1714]">
                      Inquiry Subject
                    </label>
                    <select
                      value={form.subject}
                      onChange={(e) =>
                        setForm({ ...form, subject: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#E6DFD6] bg-[#FAF8F5] px-4 py-3 text-base text-[#1A1714] focus:border-[#1E3A2F] focus:outline-none sm:text-sm"
                    >
                      <option>Product Quote &amp; Price List</option>
                      <option>Authorized Dealership Partnership</option>
                      <option>Architectural / Construction Bulk Order</option>
                      <option>India Cross-Border Export Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-[#1A1714]">
                      Requirement Details
                    </label>
                    <textarea
                      required
                      rows="4"
                      placeholder="Tell us the product type (MR Ply, Commercial, Block Board, Membrane Door), thickness, and quantity..."
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#E6DFD6] bg-[#FAF8F5] px-4 py-3 text-base text-[#1A1714] focus:border-[#1E3A2F] focus:outline-none sm:text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#1A1714] px-6 py-3.5 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#1E3A2F]"
                  >
                    Submit Inquiry
                  </button>
                </form>
              )}
            </div>
          </BlurFade>
        </div>

        {/* Embedded Google Maps Location */}
        <BlurFade delay={0.15} className="mt-12">
          <div className="overflow-hidden rounded-3xl border border-[#E7E1D8] bg-white p-3 shadow-sm">
            <div className="flex flex-col justify-between gap-3 px-4 py-3 sm:flex-row sm:items-center">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8C5320]">
                  Factory Location Map
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#1A1714]">
                  Shakambhari Plywood Industry Pvt. Ltd. — {COMPANY.address}
                </p>
              </div>
              <a
                href="https://maps.app.goo.gl/13zHyabyfZvPZXND6"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1E3A2F] px-5 py-2.5 text-xs font-semibold text-[#FAF8F5] transition hover:bg-[#162b23]"
              >
                Open in Google Maps <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="mt-2 overflow-hidden rounded-2xl border border-[#E7E1D8] bg-[#F3EFEA]">
              <iframe
                title="Shakambhari Plywood Industry Pvt. Ltd. Map"
                src="https://maps.google.com/maps?q=26.8588852,85.9211321&z=16&output=embed"
                className="h-[280px] w-full border-0 sm:h-[420px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </BlurFade>
      </section>
    </div>
  );
}

