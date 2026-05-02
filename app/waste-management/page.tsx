import type { Metadata } from "next";
import Link from "next/link";
import {
  Trash2,
  Droplets,
  Flame,
  Leaf,
  Zap,
  FlaskConical,
  Wind,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import SectionWrapper from "@/components/SectionWrapper";

export const metadata: Metadata = {
  title: "Waste Management & Environmental Services",
  description:
    "Municipal waste, hazardous disposal, wastewater treatment, and advanced waste-to-energy solutions from Estaharel's Limited.",
};

const services = [
  {
    icon: Trash2,
    title: "Municipal Waste Management",
    description:
      "End-to-end collection, segregation, and disposal of domestic and commercial waste for local government areas and urban centers.",
  },
  {
    icon: FlaskConical,
    title: "Hazardous Waste Disposal",
    description:
      "Safe handling, transport, treatment, and disposal of industrial hazardous waste in full compliance with environmental regulations.",
  },
  {
    icon: Droplets,
    title: "Wastewater Treatment",
    description:
      "Advanced biological and chemical treatment of industrial and municipal wastewater, including our proprietary AICR technology.",
  },
  {
    icon: Leaf,
    title: "Composting & Biomethanation",
    description:
      "Converting organic waste into valuable compost and biogas through aerobic composting and anaerobic digestion processes.",
  },
  {
    icon: Flame,
    title: "Waste-to-Energy",
    description:
      "Transforming non-recyclable waste into usable energy — reducing landfill burden and generating clean power simultaneously.",
  },
  {
    icon: Zap,
    title: "Refuse-Derived Fuel (RDF)",
    description:
      "Processing municipal solid waste into high-calorific fuel pellets for use in industrial kilns and co-generation facilities.",
  },
  {
    icon: Wind,
    title: "Smart Cleaning Technology",
    description:
      "Deploying mechanized sweepers, vacuum trucks, and IoT-enabled monitoring systems for efficient urban cleaning operations.",
  },
];

const aicrPoints = [
  "Uses activated carbon and specialized bacterial cultures for dual-action treatment",
  "Combines biological and chemical processes for superior pollutant removal",
  "Enables efficient processing of high-strength industrial effluents",
  "Produces treated water that meets WHO and NESREA discharge standards",
  "Compact footprint — suitable for deployment in space-constrained industrial sites",
];

export default function WasteManagementPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="relative bg-navy-800 pt-36 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern" />
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-5">
          <Trash2 className="w-full h-full text-white" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-teal-400 text-sm mb-8 hover:text-teal-300 transition-colors"
          >
            ← Back to Home
          </Link>
          <div className="inline-flex items-center gap-2 bg-teal-500/15 border border-teal-500/30 text-teal-400 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            <Trash2 className="w-3.5 h-3.5" />
            Environmental Services
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-5 max-w-2xl leading-tight">
            Waste Management &amp; Environmental Services
          </h1>
          <p className="text-white/60 text-lg max-w-2xl leading-relaxed">
            From municipal solid waste to complex industrial effluents — we provide
            comprehensive, compliant, and sustainable waste solutions across the
            entire waste management lifecycle.
          </p>
        </div>
      </section>

      {/* Overview */}
      <SectionWrapper>
        <div className="grid lg:grid-cols-5 gap-12 items-center">
          <div className="lg:col-span-3">
            <p className="section-label mb-3">Overview</p>
            <h2 className="section-title mb-5">
              Comprehensive Waste Solutions for a Cleaner Nigeria
            </h2>
            <p className="text-gray-500 leading-relaxed mb-4">
              Estaharel&apos;s Limited delivers full-spectrum waste management services
              designed for both public sector municipalities and large-scale industrial
              operations. Our integrated approach addresses every phase — from collection
              and segregation through treatment and final disposal or resource recovery.
            </p>
            <p className="text-gray-500 leading-relaxed">
              We combine proven environmental engineering methods with emerging
              technologies to help our clients meet regulatory requirements, reduce
              environmental liability, and contribute to Nigeria&apos;s sustainable
              development goals.
            </p>
          </div>
          <div className="lg:col-span-2 bg-teal-500 rounded-2xl p-8 text-white">
            <h3 className="font-heading font-semibold text-xl mb-5">
              What Sets Us Apart
            </h3>
            {[
              "Fully licensed waste management operator",
              "Modern fleet of collection and treatment equipment",
              "In-house environmental engineers and chemists",
              "Nationwide logistics and transport capability",
            ].map((p) => (
              <div key={p} className="flex items-start gap-3 mb-3 last:mb-0">
                <CheckCircle className="w-4 h-4 text-teal-200 mt-0.5 flex-shrink-0" />
                <p className="text-teal-50 text-sm">{p}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Services Grid */}
      <SectionWrapper tinted>
        <div className="text-center mb-12">
          <p className="section-label mb-3">Service Lines</p>
          <h2 className="section-title">Our Environmental Services</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div
              key={s.title}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm card-hover group"
            >
              <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-4 group-hover:bg-teal-500 group-hover:text-white transition-colors">
                <s.icon className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-semibold text-navy-800 mb-2">
                {s.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">{s.description}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* AICR Highlight */}
      <SectionWrapper>
        <div className="bg-navy-800 rounded-3xl p-10 lg:p-14 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl" />
          <div className="relative grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-teal-500/20 text-teal-400 text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
                <FlaskConical className="w-4 h-4" />
                Proprietary Technology
              </div>
              <h2 className="font-heading text-3xl font-bold text-white mb-5 leading-tight">
                Advanced Immobilized Cell Reactor (AICR)
              </h2>
              <p className="text-white/60 leading-relaxed mb-6">
                Our AICR system is a cutting-edge wastewater treatment technology that
                achieves superior effluent quality by combining biological and chemical
                treatment in a single, compact unit. It uses activated carbon as a
                carrier medium where specialized bacteria are immobilized — creating a
                highly efficient, stable treatment environment.
              </p>
              <p className="text-white/60 leading-relaxed">
                The result: faster treatment cycles, lower chemical usage, and
                consistently clean discharge that meets national and international
                standards — making it ideal for oil &amp; gas, food processing, and
                municipal applications.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              {aicrPoints.map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-3 bg-white/5 rounded-xl p-4"
                >
                  <CheckCircle className="w-4 h-4 text-teal-400 mt-0.5 flex-shrink-0" />
                  <p className="text-white/70 text-sm leading-relaxed">{point}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* CTA */}
      <section className="bg-teal-500 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-heading font-bold text-2xl text-white">
              Ready to transform your waste operations?
            </h2>
            <p className="text-white/80 mt-1">
              Our team is ready to assess your requirements and propose a tailored solution.
            </p>
          </div>
          <Link
            href="/contact"
            className="flex-shrink-0 inline-flex items-center gap-2 bg-white text-teal-600 font-semibold px-6 py-3 rounded-lg hover:bg-teal-50 transition-colors"
          >
            Get in Touch <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
