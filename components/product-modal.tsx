"use client"

import { useState, useEffect, useCallback } from "react"
import { X, Plus } from "lucide-react"
import type { Product, ProductVariant } from "@/lib/types"
import { useCart } from "@/lib/context/cart-context"
import { cn } from "@/lib/utils"

interface ProductModalProps {
  product: Product | null
  onClose: () => void
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  const { add, openCart } = useCart()
  const [mainImage, setMainImage] = useState("")
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null)

  const isOpen = !!product

  useEffect(() => {
    if (product) {
      setMainImage(product.img || "")
      if (product.variants.length > 0) {
        setSelectedVariant(product.variants[0])
      } else {
        setSelectedVariant({ name: "Unico", color: "#666", photo: undefined })
      }
    }
  }, [product])

  const handleEscape = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) onClose()
    },
    [isOpen, onClose]
  )

  useEffect(() => {
    document.addEventListener("keydown", handleEscape)
    return () => document.removeEventListener("keydown", handleEscape)
  }, [handleEscape])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  const handleAdd = () => {
    if (!product) return
    add(product, selectedVariant)
    onClose()
    openCart()
  }

  const allImages = product
    ? [...new Set([product.img, ...(product.variants.map(v => v.photo).filter(Boolean) as string[])].filter(Boolean))].slice(0, 14)
    : []

  const variants = product
    ? product.variants.length > 0
      ? product.variants
      : [{ name: "Unico", color: "#666" }]
    : []

  if (!product) return null

  return (
    <>
      {/* Blur overlay */}
      <div
        className={`fixed inset-0 z-[2400] bg-background/40 backdrop-blur-[25px] backdrop-saturate-[180%] transition-opacity duration-300 ${
          isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className={`fixed inset-0 z-[2500] flex items-center justify-center p-4 transition-opacity duration-300 ${
          isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div
          className="flex w-full max-w-[1120px] flex-col overflow-hidden rounded-2xl border border-foreground/12 bg-background/92 shadow-[0_30px_120px_rgba(0,0,0,0.65)] max-md:max-h-[80vh] md:h-[calc(100vh-32px)]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex shrink-0 items-start justify-between gap-3 border-b border-foreground/10 px-3.5 py-3">
            <div>
              <div className="text-[0.72rem] font-black uppercase tracking-[1.2px] text-foreground/55">
                {(product.categoryLabel || product.category || "").toUpperCase()}
              </div>
              <h3 className="mt-1.5 text-balance text-[1.05rem] font-black tracking-[0.2px] text-foreground">
                {product.name}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="rounded-xl border border-foreground/12 bg-foreground/[0.03] p-2 font-black text-foreground transition-all duration-200 hover:border-brand/55 hover:text-brand hover:shadow-[0_0_0_4px_rgba(var(--brand-rgb),0.10)]"
              aria-label="Cerrar"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Body */}
          <div className="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-[1.2fr_0.8fr]">
            {/* Gallery */}
            <div className="flex flex-col gap-2.5 border-b border-foreground/10 p-3 md:border-b-0 md:border-r">
              <div className="overflow-hidden p-8 rounded-2xl border border-foreground/10 bg-foreground/[0.02] max-md:aspect-square md:aspect-[3/4]">
                <img
                  src={
                    mainImage ||
                    "https://via.placeholder.com/800x1100/222222/e48321?text=Sin+foto"
                  }
                  alt={product.name}
                  className="object-center sm:p-5"
                  crossOrigin="anonymous"
                />
              </div>
              {allImages.length > 1 && (
                <div className="flex gap-2.5 overflow-x-auto pb-0.5">
                  {allImages.map((src, i) => (
                    <button
                      key={i}
                      onClick={() => setMainImage(src)}
                      className={cn(
                        "h-16 w-16 shrink-0 overflow-hidden rounded-xl border bg-foreground/[0.02] opacity-85 transition-all duration-200 hover:opacity-100 hover:border-brand/55 hover:shadow-[0_0_0_4px_rgba(var(--brand-rgb),0.10)]",
                        mainImage === src
                          ? "border-brand/55 opacity-100"
                          : "border-foreground/10"
                      )}
                    >
                      <img
                        src={src}
                        alt=""
                        className="h-full w-full object-cover"
                        crossOrigin="anonymous"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Side */}
            <div className="flex min-h-0 flex-col gap-2.5 overflow-y-auto p-3">
              <div className="font-extrabold text-foreground/80">
                {product.price || "Consultar"}
              </div>

              {product.brand && (
                <div className="mt-1">
                  <span className="inline-block rounded-full border border-foreground/12 bg-foreground/[0.04] px-3 py-1 text-[0.72rem] font-extrabold uppercase tracking-[1px] text-foreground/60">
                    {product.brand}
                  </span>
                </div>
              )}

              {product.description && (
                <div className="mt-1.5">
                  <p className="text-[0.82rem] leading-relaxed text-foreground/65">
                    {product.description}
                  </p>
                </div>
              )}

              <div className="mt-3 flex flex-wrap gap-2.5">
                <button
                  onClick={handleAdd}
                  className="inline-flex items-center gap-2.5 rounded-full bg-brand px-4 py-2.5 font-black text-brand-foreground shadow-[0_18px_55px_rgba(var(--brand-rgb),0.16)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_22px_65px_rgba(var(--brand-rgb),0.25)] active:scale-[0.98]"
                >
                  <Plus className="h-4 w-4" /> Agregar al Presupuesto
                </button>
              </div>

              <div className="mt-4 font-black text-foreground">Variante</div>
              <div className="mt-2 flex flex-wrap gap-2">
                {variants.map((v, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setSelectedVariant(v as ProductVariant)
                      if ((v as ProductVariant).photo) setMainImage((v as ProductVariant).photo!)
                    }}
                    className={cn(
                      "flex items-center gap-2.5 rounded-full border px-2.5 py-1.5 text-[0.76rem] font-black transition-all duration-200",
                      selectedVariant?.name === v.name
                        ? "border-brand/55 bg-brand/12 text-brand"
                        : "border-foreground/12 bg-foreground/[0.03] text-foreground"
                    )}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-foreground/22"
                      style={{ background: v.color || "#666" }}
                    />
                    {v.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
