"use client"

import { Plus } from "lucide-react"
import type { Product } from "@/lib/types"
import { useCart } from "@/lib/context/cart-context"

interface ProductCardProps {
  product: Product
  onOpenModal: (product: Product) => void
}

export function ProductCard({ product, onOpenModal }: ProductCardProps) {
  const { add, openCart } = useCart()

  const imgSrc =
    product.img || "https://via.placeholder.com/800x800/222222/e48321?text=Sin+foto"

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation()
    const defaultVariant = product.variants.length > 0
      ? product.variants[0]
      : { name: "Unico", color: "#666" }
    add(product, defaultVariant)
    openCart()
  }

  return (
    <figure
      onClick={() => onOpenModal(product)}
      className="group mb-8 cursor-pointer overflow-hidden rounded-2xl border border-foreground/10 bg-foreground/[0.02] shadow-[0_14px_55px_rgba(0,0,0,0.35)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-brand/50 hover:shadow-[0_25px_80px_rgba(0,0,0,0.7)]"
    >
      {/* Image */}
      <div className="relative overflow-hidden bg-foreground/[0.02]">
        <div className="relative aspect-square">
          <img
            src={imgSrc}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-all duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] contrast-[1.02] saturate-[1.05] group-hover:scale-[1.08] group-hover:contrast-[1.04] group-hover:saturate-[1.1]"
            crossOrigin="anonymous"
          />
        </div>
        {/* Image gradient overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/18" />
      </div>

      {/* Content */}
      <figcaption className="border-t border-foreground/8 bg-background/35 p-3.5 backdrop-blur-lg">
        <span className="mb-2 block text-[0.68rem] font-extrabold uppercase tracking-[1.6px] text-foreground/50">
          {product.categoryLabel || product.category}
        </span>
        <h3 className="mb-0 text-balance text-[1.02rem] font-black leading-tight tracking-[0.2px] text-foreground">
          {product.name}
        </h3>
        <div className="mt-2.5 flex items-center justify-between gap-2.5">
          <span className="text-[0.98rem] font-semibold text-foreground/78">
            {product.price}
          </span>
          <button
            onClick={handleAddToCart}
            aria-label="Agregar al carrito"
            className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full border border-foreground/12 bg-foreground/[0.04] text-brand transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-110 hover:border-brand/55 hover:bg-brand/16 active:scale-95"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </figcaption>
    </figure>
  )
}
