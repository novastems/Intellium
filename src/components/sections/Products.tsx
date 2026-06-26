// src/components/sections/Products.tsx

import { PRODUCTS } from "@/lib/constants";
import Button from "@/components/ui/Button";
import ProductCard from "@/components/Products/ProductCard";

export default function Products() {
  return (
    <section id="products" className="section relative bg-[var(--color-bg)] border-t border-[var(--color-border)]">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-[var(--color-fg-faint)]">
              Our Products
            </span>
            <h2 className="mt-4 text-3xl md:text-4xl font-medium text-white leading-tight">
              Intelligent solutions
              <br />
              for a better tomorrow.
            </h2>
          </div>
          <Button href="#" variant="outline" showArrow>
            View All Products
          </Button>
        </div>

        <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}