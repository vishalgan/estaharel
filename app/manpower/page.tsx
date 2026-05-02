import type { Metadata } from "next";
import Link from "next/link";
import {
  Users,
  Truck,
  Settings,
  TrendingUp,
  CheckCircle,
  Briefcase,
  ArrowRight,
  Wrench,
} from "lucide-react";
import SectionWrapper from "@/components/SectionWrapper";

export const metadata: Metadata = {
  title: "Manpower Supply & Equipment Leasing",
  description:
    "Scalable skilled and unskilled labour supply, flexible equipment leasing, and modern machinery solutions from Estaharel's Limited.",
};

const manpowerServices = [
  {
    icon: Briefcase,
    title: "Skilled Labour Supply",
    description:
      "Certified technicians, engineers, welders, electricians, and HSE professionals sourced, vetted, and deployed to your project site.",
  },
  {
    icon: Users,
    title: "Unskilled & Semi-Skilled Labour",
    description:
      "Reliable general operatives, site assistants, cleaners, and support staff for short-term or long-term engagements.",
  },
  {
    icon: Truck,
    title: "Equipment Leasing",
    description:
      "Modern, well-maintained plant and machinery available for flexible lease terms — from single-day hire to multi-month contracts.",
  },
  {
    icon: Wrench,
    title: "Tools & Machinery Solutions",
    description:
      "Access to the latest construction and environmental equipment without the capital expenditure of ownership.",
  },
  {
    icon: TrendingUp,
    title: "Scalable Workforce Solutions",
    description:
      "Rapidly scale your workforce up or down based on project phases — giving you operational agility without HR overhead.",
  },
  {
    icon: Settings,
    title: "Operator & Maintenance Support",
    description:
      "Leased equipment comes with trained operators and preventive maintenance included — minimizing downtime on your project.",
  },
];

const equipment = [
  "Excavators & Bulldozers",
  "Vacuum & Suction Trucks",
  "Compactors & Rollers",
  "Crane & Lifting Equipment",
  "Generators & Power Units",
  "Water Tankers & Bowsers",
  "Tipper & Haulage Trucks",
  "Pressure Washers & Sprayers",
  "Air Compressors",
  "Portable Lighting Towers",
];

const benefits = [
  "No capital expenditure on equipment",
  "Access to qualified, vetted personnel",
  "Flexible contract durations",
  "Rapid mobilization within 48–72 hours",
  "Operator training included",
  "Full compliance with labour laws",
];

export default function ManpowerPage() {
  return (
    <>
      {/* Hero */}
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
            <Users className="w-3.5 h-3.5" />
            Manpower &amp; Leasing
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-5 max-w-2xl leading-tight">
            Manpower Supply &amp; Equipment Leasing
          </h1>
          <p className="text-white/60 text-lg max-w-2xl leading-relaxed">
            The right people and the right equipment, exactly when you need them.
            Our workforce and leasing solutions are designed to keep your projects
            moving — efficiently, safely, and on budget.
          </p>
        </div>
      </section>

      {/* Services */}
      <SectionWrapper>
        <div className="text-center mb-12">
          <p className="section-label mb-3">What We Offer</p>
          <h2 className="section-title">Manpower &amp; Equipment Services</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {manpowerServices.map((s) => (
            <div
              key={s.title}
              className="group p-7 rounded-2xl border border-gray-100 shadow-sm card-hover"
            >
              <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-5 group-hover:bg-teal-500 group-hover:text-white transition-colors">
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

      {/* Equipment & Benefits split */}
      <SectionWrapper tinted>
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Equipment list */}
          <div>
            <p className="section-label mb-3">Equipment Fleet</p>
            <h2 className="section-title mb-6">Available for Lease</h2>
            <p className="text-gray-500 mb-8 leading-relaxed">
              Our fleet of modern, well-maintained machinery is available for flexible
              leasing across construction, environmental, and industrial projects.
            </p>
            <div className="grid grid-cols-2 gap-3">
              {equipment.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 bg-white rounded-xl p-3.5 border border-gray-100 shadow-sm text-sm text-navy-700"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-teal-500 flex-shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Benefits */}
          <div>
            <p className="section-label mb-3">Why Lease With Us</p>
            <h2 className="section-title mb-6">The Estaharel Advantage</h2>
            <p className="text-gray-500 mb-8 leading-relaxed">
              Choosing Estaharel for your workforce and equipment needs means
              gaining a reliable operational partner — not just a contractor.
            </p>
            <div className="flex flex-col gap-4">
              {benefits.map((b) => (
                <div
                  key={b}
                  className="flex items-start gap-3 p-4 bg-white rounded-xl border border-gray-100 shadow-sm"
                >
                  <CheckCircle className="w-5 h-5 text-teal-500 flex-shrink-0 mt-0.5" />
                  <span className="text-navy-700 text-sm font-medium">{b}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Scalability callout */}
      <SectionWrapper>
        <div className="bg-gradient-to-br from-navy-800 to-navy-700 rounded-3xl p-10 lg:p-14 text-center relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl" />
          <div className="relative">
            <TrendingUp className="w-12 h-12 text-teal-400 mx-auto mb-5" />
            <h2 className="font-heading text-3xl font-bold text-white mb-4">
              Scalable to Any Project Size
            </h2>
            <p className="text-white/60 max-w-xl mx-auto mb-8 leading-relaxed">
              Whether you need three workers for a week or a full crew of 100 for a
              multi-month project, we have the resources and logistics to deliver —
              fast, professionally, and within compliance.
            </p>
            <Link href="/contact" className="btn-primary">
              Discuss Your Requirements <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
