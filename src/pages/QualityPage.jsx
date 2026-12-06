import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Check,
  Droplets,
  Flame,
  ShieldCheck,
  Thermometer,
} from 'lucide-react';
import { COMPANY, MANUFACTURING_STEPS } from '../data/companyData';
import {
  BlurFade,
  RevealText,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';

const QC_BENCHMARKS = [
  {
    icon: ShieldCheck,
    title: 'BIS Standard Compliance',
    metric: 'IS:303 & IS:1659',
    desc: 'Every batch is checked against Bureau of Indian Standards guidelines for bond strength, density, and dimensional calibration.',
  },
  {
    icon: Droplets,
    title: 'Controlled Kiln Moisture',
    metric: '8% – 12% RH',
    desc: 'Precision seasoning keeps veneer and batten moisture uniform so finished furniture stays flat through seasonal shifts.',
  },
  {
    icon: Flame,
    title: 'High-Pressure Hot Pressing',
    metric: 'Thermal Cured',
    desc: 'Even hydraulic pressure and controlled temperature lock fortified resin deep into hardwood fibers with zero core voids.',
  },
  {
    icon: Thermometer,
    title: 'Termite & Borer Shield',
    metric: 'Multi-Stage Treated',
    desc: 'Anti-borer and anti-termite protection infused during adhesive formulation to extend structural furniture lifespan.',
  },
];

const PLY_ZONES = [
  {
    code: '01',
    name: 'Calibrated Face Veneer',
    spec: '0.5mm Selected Hardwood',
    desc: 'Smoothly sanded surface engineered for crisp laminates, veneers, or natural finish.',
  },
  {
    code: '02',
    name: 'Fortified Resin Barrier',
    spec: 'Moisture & Borer Guard',
    desc: 'High-solids adhesive matrix shielding internal layers from humidity and insects.',
  },
  {
    code: '03',
    name: '90° Cross-Band Core',
    spec: 'Alternating Grain Orientation',
    desc: 'Perpendicular fiber alignment eliminates warping and maximizes screw retention.',
  },
  {
    code: '04',
    name: 'Kiln-Seasoned Heartwood',
    spec: '8–12% Controlled Moisture',
    desc: 'Dense core compressed under hydraulic thermal pressure for void-free rigidity.',
  },
];

export default function QualityPage() {
  return (
    <div className="bg-[#FAF8F5]">
      {/* Header */}
      <section className="border-b border-[#E7E1D8] bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl space-y-4">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8C5320]">
              <Award className="h-3.5 w-3.5" /> {COMPANY.certification}
            </p>
            <h1 className="font-serif text-4xl font-semibold tracking-tight text-[#1A1714] sm:text-6xl">
              <RevealText>Quality</RevealText>{' '}
              <RevealText delay={0.1}>
                <span className="italic font-normal text-[#1E3A2F]">
                  Assurance
                </span>
              </RevealText>
            </h1>
            <p className="text-sm leading-relaxed text-[#595148] sm:text-base">
              {COMPANY.profile.qualityAssurance}
            </p>
          </div>
        </div>
      </section>

      {/* Clean Architectural Structural Spec Table */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8C5320]">
              Panel Architecture
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#1A1714] sm:text-4xl">
              Engineered Layer by Layer
            </h2>
            <p className="text-sm leading-relaxed text-[#595148]">
              Cross-laminated grain architecture eliminates internal tension,
              prevents warping, and delivers clean edges for carpenters and
              architectural fit-outs.
            </p>
            <ul className="space-y-2.5 pt-2 text-xs font-medium text-[#1A1714]">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#1E3A2F]" />
                Zero core gaps &amp; uniform thickness calibration
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#1E3A2F]" />
                Smoothly sanded faces ready for laminates or polish
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#1E3A2F]" />
                Engineered for high nail and screw holding strength
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-[#E7E1D8] rounded-2xl border border-[#E7E1D8] bg-white">
              {PLY_ZONES.map((zone) => (
                <div
                  key={zone.code}
                  className="flex flex-col justify-between gap-2 p-6 sm:flex-row sm:items-center"
                >
                  <div className="flex items-start gap-4">
                    <span className="font-mono text-xs font-semibold text-[#8C5320]">
                      {zone.code}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-[#1A1714]">
                        {zone.name}
                      </h3>
                      <p className="mt-1 text-xs text-[#595148]">{zone.desc}</p>
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] font-medium text-[#1E3A2F]">
                    {zone.spec}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quality Testing Pillars */}
      <section className="border-y border-[#E7E1D8] bg-[#F3EFEA]/70 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {QC_BENCHMARKS.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E7E1D8] bg-white p-6">
                    <div>
                      <div className="flex items-center justify-between">
                        <Icon className="h-5 w-5 text-[#1E3A2F]" />
                        <span className="font-mono text-[11px] font-semibold text-[#8C5320]">
                          {item.metric}
                        </span>
                      </div>
                      <h3 className="mt-5 font-serif text-2xl font-semibold text-[#1A1714]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#595148]">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* 6-Stage Manufacturing Process */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
        <BlurFade className="max-w-2xl space-y-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8C5320]">
            6-Stage Production Pipeline
          </p>
          <h2 className="font-serif text-3xl font-semibold text-[#1A1714] sm:text-4xl">
            From Raw Hardwood Log to Certified Panel
          </h2>
        </BlurFade>

        <StaggerContainer className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {MANUFACTURING_STEPS.map((s) => (
            <StaggerItem key={s.step}>
              <div className="h-full rounded-2xl border border-[#E7E1D8] bg-white p-7 transition hover:border-[#1A1714]/30">
                <span className="font-mono text-xl font-semibold text-[#8C5320]">
                  {s.step}
                </span>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-[#1A1714]">
                  {s.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#595148]">
                  {s.desc}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="mt-12 text-center">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-full bg-[#1E3A2F] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-[#162b23]"
          >
            Inspect Certified Products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
