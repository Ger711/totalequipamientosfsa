import { Suspense } from "react"
import { fetchProducts } from "@/lib/services/products"
import { TopMarquee } from "@/components/top-marquee"
import { BrandsSection } from "@/components/brands-section"
import { HeroSection } from "@/components/hero-section"
import { CatalogClient } from "@/components/catalog-client"
import { MapSection } from "@/components/map-section"
import { ProductGridSkeleton } from "@/components/product-grid-skeleton"

export default async function HomePage() {
  const products = await fetchProducts()

  return (
    <main className="min-h-screen pb-6">
      <TopMarquee />

      <Suspense fallback={<ProductGridSkeleton />}>
        <CatalogClient products={products}>
          <BrandsSection />
          <HeroSection products={products} />
        </CatalogClient>
      </Suspense>

      <MapSection />
    </main>
  )
}
