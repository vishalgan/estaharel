import Link from "next/link";
import { Leaf, MapPin, Phone, Mail, ArrowRight } from "lucide-react";

const services = [
  { label: "Waste Management", href: "/waste-management" },
  { label: "Construction & Engineering", href: "/construction" },
  { label: "Manpower & Equipment", href: "/manpower" },
  { label: "Contact Us", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-white">
      {/* Top CTA bar */}
      <div className="bg-teal-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-heading font-semibold text-white text-lg">
            Ready to start your next project?
          </p>
          <Link
            href="/contact"
            className="flex items-center gap-2 bg-white text-teal-600 font-semibold px-5 py-2.5 rounded-lg hover:bg-teal-50 transition-colors text-sm"
          >
            Get in Touch <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 bg-teal-500 rounded-lg flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <div className="leading-none">
                <span className="block text-white font-heading font-bold text-base">
                  Estaharel&apos;s Limited
                </span>
                <span className="block text-teal-400 text-xs tracking-widest uppercase font-medium">
                  Environmental & Engineering
                </span>
              </div>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed max-w-sm">
              A forward-thinking company specializing in environmental sustainability,
              infrastructure development, and industrial services across Nigeria.
            </p>

            {/* Contact snippets */}
            <div className="mt-6 flex flex-col gap-3">
              <div className="flex items-start gap-3 text-sm text-white/60">
                <MapPin className="w-4 h-4 text-teal-400 mt-0.5 flex-shrink-0" />
                <span>KM 17 East-West Road, Eteo-Eleme, Port Harcourt, Nigeria</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-white/60">
                <Phone className="w-4 h-4 text-teal-400 flex-shrink-0" />
                <span>+234 803 310 6087 &nbsp;|&nbsp; +234 805 808 8080</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-white/60">
                <Mail className="w-4 h-4 text-teal-400 flex-shrink-0" />
                <a
                  href="mailto:ojogbofranklin@gmail.com"
                  className="hover:text-teal-400 transition-colors"
                >
                  ojogbofranklin@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading font-semibold text-white mb-4 text-sm uppercase tracking-widest">
              Services
            </h3>
            <ul className="flex flex-col gap-2.5">
              {services.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="text-white/60 hover:text-teal-400 text-sm transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-teal-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Certifications / badges */}
          <div>
            <h3 className="font-heading font-semibold text-white mb-4 text-sm uppercase tracking-widest">
              Our Commitment
            </h3>
            <div className="flex flex-col gap-3">
              {[
                "ISO-Aligned Quality Standards",
                "HSE-Compliant Operations",
                "Eco-Friendly Processes",
                "24/7 Project Support",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-sm text-white/60"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-teal-500 flex-shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <p>© {new Date().getFullYear()} Estaharel&apos;s Limited. All rights reserved.</p>
          <p>KM 17 East-West Road (PHC-Eket Section), Port Harcourt, Nigeria</p>
        </div>
      </div>
    </footer>
  );
}
