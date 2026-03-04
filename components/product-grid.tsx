"use client"

import { useRef, useEffect } from "react"
import type { Product } from "@/lib/types"
import { ProductCard } from "@/components/product-card"

interface ProductGridProps {
  products: Product[]
  onOpenModal: (product: Product) => void
}

export function ProductGrid({ products, onOpenModal }: ProductGridProps) {
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!gridRef.current) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in")
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )

    const items = gridRef.current.querySelectorAll(".product-item")
    items.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [products])

  if (products.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="font-black text-foreground/65">
          No hay productos para mostrar.
        </p>
      </div>
    )
  }

  return (
    <div
      ref={gridRef}
      className="mx-auto grid w-[92%] max-w-[1600px] grid-cols-2 gap-x-4 gap-y-0 pt-2.5 md:grid-cols-2 lg:grid-cols-3"
    >
      {products.map((product) => (
        <div
          key={product.id}
          className="product-item opacity-0 translate-y-[30px] transition-all duration-[600ms] ease-out [&.animate-in]:opacity-100 [&.animate-in]:translate-y-0"
        >
          <ProductCard product={product} onOpenModal={onOpenModal} />
        </div>
      ))}
    </div>
  )
}
