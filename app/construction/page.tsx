import type { Metadata } from "next";
import Link from "next/link";
import {
  HardHat,
  Wrench,
  Zap,
  Waves,
  Drill,
  Shield,
  Leaf,
  Package,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import SectionWrapper from "@/components/SectionWrapper";

export const metadata: Metadata = {
  title: "Construction & Engineering Services",
  description:
    "Civil works, structural engineering, dredging, and well treatment — delivered with safety and sustainability by Estaharel's Limited.",
};

const services = [
  {
    icon: HardHat,
    title: "Civil & Structural Works",
    description:
      "Design and construction of foundations, reinforced concrete structures, roads, drainage systems, and civil infrastructure across residential and industrial settings.",
  },
  {
    icon: Zap,
    title: "Electrical & Plumbing",
    description:
      "Complete MEP (Mechanical, Electrical, Plumbing) installation services for industrial facilities, commercial buildings, and public infrastructure.",
  },
  {
    icon: Waves,
    title: "Dredging Operations",
    description:
      "Removal of sediment, debris, and contaminants from rivers, ports, and waterways — restoring navigability and environmental health to aquatic zones.",
  },
  {
    icon: Drill,
    title: "Well Treatment",
    description:
      "Rehabilitation, cleaning, and optimization of water and oil wells — including chemical treatment, hydraulic workover, and production enhancement services.",
  },
];

const differentiators = [
  {
    icon: Shield,
    title: "Safety-First Approach",
    body: "Every Estaharel construction site operates under a rigorous HSE management system. We invest in training, PPE, and incident-prevention protocols to protect our workforce and clients.",
  },
  {
    icon: Wrench,
    title: "Modern Engineering Methods",
    body: "We apply current best practices in structural analysis, project scheduling, and quality assurance — using industry-standard software and certified engineering professionals.",
  },
  {
    icon: Leaf,
    title: "Sustainable Practices",
    body: "From material sourcing to waste handling on site, we integrate environmental considerations into every phase of construction — minimising our project footprint.",
  },
  {
    icon: Package,
    title: "End-to-End Project Delivery",
    body: "We manage projects from feasibility and design through procurement, construction, testing, and handover — a single accountable partner for the full lifecycle.",
  },
];

const processSteps = [
  { step: "01", title: "Site Assessment", desc: "Detailed survey and feasibility study" },
  { step: "02", title: "Engineering Design", desc: "Technical drawings and specifications" },
  { step: "03", title: "Procurement", desc: "Sourcing certified materials and equipment" },
  { step: "04", title: "Construction", desc: "Supervised execution with quality checks" },
  { step: "05", title: "Testing & Commissioning", desc: "Verification against design standards" },
  { step: "06", title: "Handover & Support", desc: "Documentation and post-project support" },
];

export default function ConstructionPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="relative bg-navy-800 pt-36 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-teal-400 text-sm mb-8 hover:text-teal-300 transition-colors"
          >
            ← Back to Home
          </Link>
          <div className="inline-flex items-center gap-2 bg-teal-500/15 border border-teal-500/30 text-teal-400 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            <HardHat className="w-3.5 h-3.5" />
            Engineering Services
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-5 max-w-2xl leading-tight">
            Construction &amp; Engineering Services
          </h1>
          <p className="text-white/60 text-lg max-w-2xl leading-relaxed">
            From groundbreaking to handover — we deliver civil, structural, and
            specialist engineering projects with precision, safety, and sustainability
            embedded at every stage.
          </p>
        </div>
      </section>

      {/* Service Lines */}
      <SectionWrapper>
        <div className="text-center mb-12">
          <p className="section-label mb-3">Our Capabilities</p>
          <h2 className="section-title">Engineering Services We Provide</h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-6">
          {services.map((s) => (
            <div
              key={s.title}
              className="group flex gap-5 p-7 rounded-2xl border border-gray-100 shadow-sm card-hover"
            >
              <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center flex-shrink-0 group-hover:bg-teal-500 group-hover:text-white transition-colors">
                <s.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-navy-800 mb-2">
                  {s.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.description}</p>
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* Differentiators */}
      <SectionWrapper tinted>
        <div className="text-center mb-12">
          <p className="section-label mb-3">Our Approach</p>
          <h2 className="section-title">What Makes Our Construction Different</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {differentiators.map((d) => (
            <div
              key={d.title}
              className="bg-white rounded-2xl p-7 border border-gray-100 card-hover group"
            >
              <div className="w-11 h-11 rounded-xl bg-navy-50 text-navy-600 flex items-center justify-center mb-5 group-hover:bg-navy-800 group-hover:text-white transition-colors">
                <d.icon className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-semibold text-navy-800 mb-2">
                {d.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">{d.body}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* Process */}
      <SectionWrapper>
        <div className="text-center mb-12">
          <p className="section-label mb-3">How We Work</p>
          <h2 className="section-title">Our Project Delivery Process</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {processSteps.map((p, i) => (
            <div
              key={p.step}
              className="flex gap-4 p-6 rounded-2xl border border-gray-100 hover:border-teal-200 transition-colors"
            >
              <span className="font-heading font-bold text-3xl text-teal-100 flex-shrink-0">
                {p.step}
              </span>
              <div>
                <h3 className="font-heading font-semibold text-navy-800 mb-1">
                  {p.title}
                </h3>
                <p className="text-gray-500 text-sm">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* CTA */}
      <section className="bg-navy-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-heading font-bold text-2xl text-white">
              Have a construction project in mind?
            </h2>
            <p className="text-white/60 mt-1">
              Share your requirements with our engineering team for a consultation.
            </p>
          </div>
          <Link
            href="/contact"
            className="flex-shrink-0 btn-primary"
          >
            Request a Consultation <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
