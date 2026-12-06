import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Compass,
  Factory,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { BRANDS, COMPANY, LEADERSHIP, STATS } from '../data/companyData';
import {
  BlurFade,
  CountUp,
  RevealText,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';

export default function AboutPage() {
  return (
    <div className="bg-[#FAF8F5]">
      {/* Page Header */}
      <section className="border-b border-[#E6DFD6] bg-white/70 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E6DFD6] bg-[#FAF8F5] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#9A5B25]">
              Company Profile • Est. {COMPANY.establishedBS}
            </span>
            <h1 className="font-serif text-4xl font-semibold tracking-tight text-[#1A1714] sm:text-6xl">
              <RevealText>Rooted in Craft.</RevealText>{' '}
              <RevealText delay={0.12}>
                <span className="italic font-medium text-[#1E3A2F]">
                  Built on Trust.
                </span>
              </RevealText>
            </h1>
            <p className="text-base leading-relaxed text-[#4F473E]">
              “{COMPANY.nepaliQuote}” — {COMPANY.name} stands for dependable
              quality, refined finishing, and lasting partnerships across Nepal
              and India.
            </p>
          </div>
        </div>
      </section>

      {/* About Story + Aerial Factory */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <BlurFade className="lg:col-span-6 space-y-5">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9A5B25]">
              About Us
            </span>
            <h2 className="font-serif text-3xl font-semibold text-[#1A1714] sm:text-4xl">
              Forward-Looking Wood Panel Manufacturing in Nepal
            </h2>
            {COMPANY.profile.about.map((para, i) => (
              <p key={i} className="text-sm leading-relaxed text-[#4F473E] sm:text-base">
                {para}
              </p>
            ))}

            <div className="flex flex-wrap gap-2 pt-2">
              {BRANDS.map((b) => (
                <span
                  key={b.id}
                  className="rounded-full border border-[#E6DFD6] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1A1714]"
                >
                  {b.name}
                </span>
              ))}
            </div>
          </BlurFade>

          <BlurFade delay={0.12} className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[#E6DFD6] bg-white p-3 shadow-lg">
              <img
                src={COMPANY.images.factoryAerial}
                alt="Shakambhari Plywood Industries Manufacturing Campus"
                className="aspect-[16/11] w-full rounded-2xl object-cover"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 px-3 pt-3 pb-1 text-xs text-[#4F473E]">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#1A1714]">
                  <Factory className="h-4 w-4 text-[#1E3A2F]" />
                  {COMPANY.address}
                </span>
                <a
                  href={COMPANY.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#9A5B25] hover:underline"
                >
                  <MapPin className="h-3.5 w-3.5" /> Google Location
                </a>
              </div>
            </div>
          </BlurFade>
        </div>

        {/* Metrics Row */}
        <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#E6DFD6] bg-white p-6"
            >
              <p className="font-serif text-3xl font-semibold text-[#1E3A2F] sm:text-4xl">
                <CountUp target={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-1 text-xs font-medium text-[#4F473E]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Vision, Mission, Commitment, Why Choose Us */}
      <section className="border-y border-[#E6DFD6] bg-[#F3EFEA]/70 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <StaggerContainer className="grid gap-6 md:grid-cols-2">
            <StaggerItem>
              <div className="h-full rounded-3xl border border-[#E6DFD6] bg-white p-8">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1E3A2F]/10 text-[#1E3A2F]">
                  <Compass className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-semibold text-[#1A1714]">
                  Our Vision
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4F473E]">
                  {COMPANY.profile.vision}
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="h-full rounded-3xl border border-[#E6DFD6] bg-white p-8">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#9A5B25]/10 text-[#9A5B25]">
                  <Target className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-semibold text-[#1A1714]">
                  Our Mission
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4F473E]">
                  {COMPANY.profile.mission}
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="h-full rounded-3xl border border-[#E6DFD6] bg-white p-8">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1E3A2F]/10 text-[#1E3A2F]">
                  <HeartHandshake className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-semibold text-[#1A1714]">
                  Our Commitment
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4F473E]">
                  {COMPANY.profile.commitment}
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="h-full rounded-3xl border border-[#E6DFD6] bg-white p-8">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#9A5B25]/10 text-[#9A5B25]">
                  <Award className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-semibold text-[#1A1714]">
                  Why Choose Us
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4F473E]">
                  {COMPANY.profile.whyChooseUs}
                </p>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <BlurFade className="max-w-2xl space-y-3">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9A5B25]">
            Executive Leadership
          </span>
          <h2 className="font-serif text-3xl font-semibold text-[#1A1714] sm:text-4xl">
            The People Behind Every Sheet
          </h2>
        </BlurFade>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {LEADERSHIP.map((leader) => (
            <BlurFade key={leader.name}>
              <div className="overflow-hidden rounded-3xl border border-[#E6DFD6] bg-white shadow-sm">
                <div className="aspect-[4/3] overflow-hidden bg-[#F3EFEA]">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="p-7">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-serif text-2xl font-semibold text-[#1A1714]">
                      {leader.name}
                    </h3>
                    <span className="rounded-full bg-[#1E3A2F]/10 px-3 py-1 text-xs font-semibold text-[#1E3A2F]">
                      {leader.role}
                    </span>
                  </div>
                  <blockquote className="mt-4 border-l-2 border-[#C99346] pl-4 text-sm italic leading-relaxed text-[#1A1714]">
                    “{leader.quote}”
                  </blockquote>
                  <p className="mt-4 text-sm leading-relaxed text-[#4F473E]">
                    {leader.bio}
                  </p>
                </div>
              </div>
            </BlurFade>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#E6DFD6] bg-white p-7">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-7 w-7 text-[#1E3A2F]" />
            <div>
              <h4 className="text-base font-semibold text-[#1A1714]">
                Explore Our BIS-Certified Collection
              </h4>
              <p className="text-xs text-[#4F473E]">
                MR Ply, Commercial Plywood, Block Board &amp; Membrane Doors
              </p>
            </div>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-full bg-[#1E3A2F] px-6 py-3 text-xs font-semibold text-[#FAF8F5] transition hover:bg-[#152a22]"
          >
            Browse Products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

