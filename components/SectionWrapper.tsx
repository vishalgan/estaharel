import { ReactNode } from "react";

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  id?: string;
  tinted?: boolean;
}

export default function SectionWrapper({
  children,
  className = "",
  id,
  tinted = false,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`py-20 lg:py-28 ${tinted ? "bg-navy-50/60 grid-bg" : ""} ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}
