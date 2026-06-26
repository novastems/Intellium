// src/components/products/ProductCard.tsx

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/lib/constants";
import ProductIcon from "./ProductIcon";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-9 flex flex-col h-full min-h-[300px]">
      <div
        className="w-9 h-9 rounded-full border flex items-center justify-center"
        style={{ borderColor: product.accentColor }}
      >
        <ProductIcon id={product.id} color={product.accentColor} />
      </div>

      <h3 className="mt-7 text-base font-semibold tracking-wide text-white">
        {product.name}
      </h3>
      <p className="mt-2 text-sm text-[var(--color-fg-muted)]">
        {product.tagline}
      </p>
      <p className="mt-5 text-sm text-[var(--color-fg-muted)] leading-relaxed flex-1">
        {product.description}
      </p>

      <div className="mt-7">
        {product.status === "available" && product.href ? (
          product.externalLink ? (
            
             <a href={product.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-[var(--color-accent-blue)] hover:underline"
            >
              Learn More <ArrowRight size={14} />
            </a>
          ) : (
            <Link
              href={product.href}
              className="inline-flex items-center gap-1 text-sm text-[var(--color-accent-blue)] hover:underline"
            >
              Learn More <ArrowRight size={14} />
            </Link>
          )
        ) : (
          <span className="text-sm text-[var(--color-fg-faint)]">
            Coming Soon
          </span>
        )}
      </div>
    </div>
  );
}