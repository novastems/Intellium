// src/components/products/ProductIcon.tsx

import type { ProductId } from "@/lib/constants";

interface ProductIconProps {
  id: ProductId;
  color: string;
}

export default function ProductIcon({ id, color }: ProductIconProps) {
  if (id === "lens") {
    return (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <circle cx="9" cy="9" r="7" stroke={color} strokeWidth="1" strokeDasharray="1.5 1.5" />
        <circle cx="9" cy="9" r="3.8" stroke={color} strokeWidth="1" />
        <circle cx="9" cy="9" r="1" fill={color} />
      </svg>
    );
  }

  if (id === "nova") {
    return (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <circle cx="9" cy="9" r="6.5" stroke={color} strokeWidth="0.8" strokeDasharray="1 1.6" />
        <circle cx="9" cy="9" r="1.3" fill={color} />
      </svg>
    );
  }

  if (id === "atlas") {
    return (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <polygon
          points="9,2 15.5,5.5 15.5,12.5 9,16 2.5,12.5 2.5,5.5"
          stroke={color}
          strokeWidth="1"
        />
        <path d="M9 2 L9 16 M2.5 5.5 L15.5 12.5 M15.5 5.5 L2.5 12.5" stroke={color} strokeWidth="0.6" opacity="0.6" />
      </svg>
    );
  }

  // aurora
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <polygon points="9,2.5 15.5,14 2.5,14" stroke={color} strokeWidth="1" />
    </svg>
  );
}