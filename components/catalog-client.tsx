"use client"

import { useState, useMemo, useCallback } from "react"
import type { Product, CategorySlug } from "@/lib/types"
import { SiteHeader } from "@/components/site-header"
import { CategoryNav } from "@/components/category-nav"
import { BrandFilter } from "@/components/brand-filter"
import { ProductGrid } from "@/components/product-grid"
import { CartSidebar } from "@/components/cart-sidebar"
import { ProductModal } from "./product-modal"

interface CatalogClientProps {
  products: Product[]
  children?: React.ReactNode
}

export function CatalogClient({ products, children }: CatalogClientProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [activeCategory, setActiveCategory] = useState<CategorySlug>("all")
  const [activeBrand, setActiveBrand] = useState("all")
  const [modalProduct, setModalProduct] = useState<Product | null>(null)

  const availableBrands = useMemo(() => {
    const brands = new Set<string>()
    products.forEach((p) => {
      if (p.brand && p.brand.trim()) brands.add(p.brand.trim())
    })
    return Array.from(brands).sort()
  }, [products])

  const isSearching = searchTerm.trim().length > 0

  const filteredProducts = useMemo(() => {
    let data = [...products]

    if (isSearching) {
      const term = searchTerm.toLowerCase()
      return data.filter((p) => p.name.toLowerCase().includes(term))
    }

    if (activeCategory !== "all") {
      data = data.filter((p) => p.category === activeCategory)
    }
    if (activeBrand !== "all") {
      data = data.filter((p) => p.brand === activeBrand)
    }
    return data
  }, [products, activeCategory, activeBrand, searchTerm, isSearching])

  const handleOpenModal = useCallback((product: Product) => {
    setModalProduct(product)
  }, [])

  const handleCloseModal = useCallback(() => {
    setModalProduct(null)
  }, [])

  return (
    <>
      <SiteHeader searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      {children}

      <CategoryNav
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      <ProductGrid products={filteredProducts} onOpenModal={handleOpenModal} />

      <ProductModal product={modalProduct} onClose={handleCloseModal} />
      <CartSidebar />
    </>
  )
}
