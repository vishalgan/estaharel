import Link from "next/link";
import { LucideIcon, ArrowRight } from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
  accent?: boolean;
}

export default function ServiceCard({
  icon: Icon,
  title,
  description,
  href,
  accent = false,
}: ServiceCardProps) {
  return (
    <div
      className={`group relative flex flex-col p-8 rounded-2xl border card-hover ${
        accent
          ? "bg-navy-800 border-navy-700 text-white"
          : "bg-white border-gray-100 shadow-sm"
      }`}
    >
      {/* Icon */}
      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-colors ${
          accent
            ? "bg-teal-500/20 text-teal-400 group-hover:bg-teal-500 group-hover:text-white"
            : "bg-teal-50 text-teal-600 group-hover:bg-teal-500 group-hover:text-white"
        }`}
      >
        <Icon className="w-6 h-6" />
      </div>

      <h3
        className={`font-heading font-semibold text-xl mb-3 ${
          accent ? "text-white" : "text-navy-800"
        }`}
      >
        {title}
      </h3>

      <p
        className={`text-sm leading-relaxed flex-1 ${
          accent ? "text-white/60" : "text-gray-500"
        }`}
      >
        {description}
      </p>

      <Link
        href={href}
        className={`inline-flex items-center gap-2 mt-6 text-sm font-semibold transition-colors ${
          accent
            ? "text-teal-400 hover:text-teal-300"
            : "text-teal-600 hover:text-teal-700"
        }`}
      >
        Learn more <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </Link>

      {/* Bottom accent line */}
      <div
        className={`absolute bottom-0 left-8 right-8 h-0.5 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left ${
          accent ? "bg-teal-500" : "bg-teal-500"
        }`}
      />
    </div>
  );
}
