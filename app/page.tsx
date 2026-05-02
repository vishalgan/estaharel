import type { Metadata } from "next";
import Link from "next/link";
import {
  Trash2,
  HardHat,
  Users,
  CheckCircle,
  ArrowRight,
  Shield,
  Zap,
  Globe,
  Award,
} from "lucide-react";
import ServiceCard from "@/components/ServiceCard";
import SectionWrapper from "@/components/SectionWrapper";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Estaharel's Limited delivers waste management, construction engineering, and manpower services across Nigeria.",
};

const whyChooseUs = [
  {
    icon: Award,
    title: "Proven Industry Expertise",
    description:
      "Years of hands-on experience delivering complex environmental and infrastructure projects for government and enterprise clients.",
  },
  {
    icon: Globe,
    title: "Sustainable & Eco-Friendly",
    description:
      "Every solution we design considers long-term environmental impact, integrating green technologies and circular economy principles.",
  },
  {
    icon: Shield,
    title: "Safety & Quality Standards",
    description:
      "We operate to the highest HSE standards on every project site, ensuring the protection of people, assets, and the environment.",
  },
  {
    icon: Zap,
    title: "Technology-Driven Operations",
    description:
      "From smart cleaning systems to advanced wastewater reactors, we leverage modern technology for superior results.",
  },
];

const stats = [
  { value: "10+", label: "Years of Experience" },
  { value: "50+", label: "Projects Delivered" },
  { value: "100%", label: "HSE Compliance" },
  { value: "24/7", label: "Project Support" },
];

export default function HomePage() {
  return (
    <>
      {/* ── HERO ────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center bg-navy-800 overflow-hidden">
        {/* Background layers */}
        <div className="absolute inset-0 bg-hero-pattern" />
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
          }}
        />

        {/* Teal glow accent */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
          <div className="max-w-3xl">
            {/* Label pill */}
            <div className="inline-flex items-center gap-2 bg-teal-500/15 border border-teal-500/30 text-teal-400 text-sm font-medium px-4 py-1.5 rounded-full mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
              Environmental Services &amp; Engineering Solutions
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-6">
              Sustainable Infrastructure &amp;{" "}
              <span className="text-teal-400">Environmental</span> Solutions
            </h1>

            <p className="text-white/60 text-lg sm:text-xl leading-relaxed mb-10 max-w-2xl">
              Delivering waste management, engineering, and industrial services with
              efficiency, safety, and innovation — built for Nigeria&apos;s future.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/#services" className="btn-primary text-base px-7 py-3.5">
                Our Services <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/contact" className="btn-outline text-base px-7 py-3.5">
                Contact Us
              </Link>
            </div>
          </div>

          {/* Stats bar */}
          <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden">
            {stats.map((s) => (
              <div
                key={s.label}
                className="bg-navy-800/80 backdrop-blur px-6 py-6 text-center"
              >
                <p className="font-heading font-bold text-3xl text-teal-400">{s.value}</p>
                <p className="text-white/50 text-sm mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ───────────────────────────────────────────── */}
      <SectionWrapper>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="section-label mb-3">About Us</p>
            <h2 className="section-title mb-6">
              A New Standard in Environmental &amp; Industrial Services
            </h2>
            <p className="text-gray-500 leading-relaxed mb-5">
              Estaharel&apos;s Limited is a forward-thinking company specializing in
              environmental sustainability, infrastructure development, and industrial
              services. We deliver innovative and cost-effective solutions across waste
              management, construction, and manpower services.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8">
              Headquartered in Port Harcourt, we serve government agencies, industrial
              operators, and enterprise clients who demand precision, accountability,
              and results that last.
            </p>
            <Link href="/contact" className="btn-outline-navy">
              Work With Us <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Visual block */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-navy-800 rounded-2xl p-6 text-white flex flex-col justify-between min-h-[160px]">
              <HardHat className="w-8 h-8 text-teal-400" />
              <p className="font-heading font-semibold text-lg mt-4">
                Engineering Excellence
              </p>
            </div>
            <div className="bg-teal-500 rounded-2xl p-6 text-white flex flex-col justify-between min-h-[160px] mt-8">
              <Globe className="w-8 h-8 text-white/80" />
              <p className="font-heading font-semibold text-lg mt-4">
                Eco-First Design
              </p>
            </div>
            <div className="bg-gray-100 rounded-2xl p-6 flex flex-col justify-between min-h-[160px] -mt-4">
              <Users className="w-8 h-8 text-teal-600" />
              <p className="font-heading font-semibold text-lg text-navy-800 mt-4">
                Expert Workforce
              </p>
            </div>
            <div className="bg-navy-100 rounded-2xl p-6 flex flex-col justify-between min-h-[160px] mt-4">
              <Shield className="w-8 h-8 text-navy-600" />
              <p className="font-heading font-semibold text-lg text-navy-800 mt-4">
                Safety Always
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* ── SERVICES ────────────────────────────────────────── */}
      <SectionWrapper id="services" tinted>
        <div className="text-center mb-14">
          <p className="section-label mb-3">What We Do</p>
          <h2 className="section-title">Our Core Services</h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            From municipal waste to major construction projects, we provide end-to-end
            solutions that combine technical expertise with environmental responsibility.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <ServiceCard
            icon={Trash2}
            title="Waste Management & Environmental Services"
            description="Comprehensive waste solutions including municipal collection, hazardous disposal, wastewater treatment, composting, and waste-to-energy technologies."
            href="/waste-management"
          />
          <ServiceCard
            icon={HardHat}
            title="Construction & Engineering Services"
            description="Civil works, structural engineering, dredging, electrical & plumbing installations — delivered with a safety-first, sustainable approach."
            href="/construction"
            accent
          />
          <ServiceCard
            icon={Users}
            title="Manpower Supply & Equipment Leasing"
            description="Scalable skilled and unskilled labour supply, flexible equipment leasing, and modern machinery solutions for projects of any size."
            href="/manpower"
          />
        </div>
      </SectionWrapper>

      {/* ── WHY CHOOSE US ───────────────────────────────────── */}
      <SectionWrapper>
        <div className="text-center mb-14">
          <p className="section-label mb-3">Why Estaharel&apos;s</p>
          <h2 className="section-title">Built for Performance. <br />Committed to the Planet.</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChooseUs.map((item) => (
            <div
              key={item.title}
              className="group p-6 rounded-2xl border border-gray-100 hover:border-teal-200 hover:shadow-lg hover:shadow-teal-50 transition-all duration-300"
            >
              <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-5 group-hover:bg-teal-500 group-hover:text-white transition-colors">
                <item.icon className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-semibold text-navy-800 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* ── CTA BANNER ──────────────────────────────────────── */}
      <section className="bg-navy-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-2xl mx-auto">
            <CheckCircle className="w-12 h-12 text-teal-400 mx-auto mb-5" />
            <h2 className="font-heading text-3xl lg:text-4xl font-bold text-white mb-5">
              Let&apos;s Build Something Sustainable Together
            </h2>
            <p className="text-white/60 mb-8">
              Contact our team to discuss your project requirements. We serve
              government agencies, oil &amp; gas operators, and enterprise clients
              across Nigeria.
            </p>
            <Link href="/contact" className="btn-primary text-base px-8 py-4">
              Start a Conversation <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
