// src/components/ui/Button.tsx

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href: string;
  variant?: "solid" | "outline";
  showArrow?: boolean;
  external?: boolean;
}

export default function Button({
  children,
  href,
  variant = "solid",
  showArrow = false,
  external = false,
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md px-6 py-3 text-sm font-medium transition-all duration-300 ease-out";

  const isSolid = variant === "solid";

  const variantStyles = isSolid
    ? "bg-white hover:bg-gray-100 hover:-translate-y-px hover:shadow-lg"
    : "bg-transparent border border-[#2a3038] hover:border-[#4a5260] hover:bg-white/5 hover:-translate-y-px";

  const textColor: React.CSSProperties = isSolid
    ? { color: "#0a0a0a" }
    : { color: "#ffffff" };

  const content = (
    <>
      {children}
      {showArrow && <ArrowRight size={16} strokeWidth={2} />}
    </>
  );

  if (external) {
    return (
      
       <a href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${baseStyles} ${variantStyles}`}
        style={textColor}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={`${baseStyles} ${variantStyles}`} style={textColor}>
      {content}
    </Link>
  );
}