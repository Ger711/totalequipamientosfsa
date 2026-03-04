import type { Product } from "@/lib/types"
import { Tag } from "lucide-react"

interface HeroSectionProps {
  products: Product[]
}

export function HeroSection({ products }: HeroSectionProps) {
  const hotspotProduct = products.find((p) => p.id === 7) || products[0]

  return (
    <section className="mx-auto mt-6 w-[92%] max-w-[1600px] overflow-hidden rounded-3xl border border-foreground/10 shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
      <div className="relative aspect-[16/7] bg-card max-md:aspect-square">
        <picture>
          <source
            media="(max-width: 768px)"
            srcSet="https://i.postimg.cc/bJB45T39/portada-celu-total.jpg"
          />
          <img
            src="https://i.postimg.cc/4NLHShgN/portada-total.jpg"
            alt="Portada del catalogo"
            className="h-full w-full object-cover"
            crossOrigin="anonymous"
          />
        </picture>

        {/* Dim overlay */}
        <div className="pointer-events-none absolute inset-0 bg-background/30" />

        {/* Hero text */}
        <div className="pointer-events-none absolute left-6 top-6 z-10 md:left-10 md:top-8">
          <h1 className="text-balance text-2xl font-black uppercase text-foreground drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] md:text-3xl lg:text-4xl">
            Tu Negocio, Equipado.
          </h1>
          <p className="text-sm font-bold uppercase tracking-wider text-brand drop-shadow-[0_2px_5px_rgba(0,0,0,0.8)]">
            Calidad Profesional
          </p>
        </div>

        {/* Hotspot */}
        {hotspotProduct && (
          <div className="group absolute z-10 -translate-x-1/2 -translate-y-1/2 max-md:left-[25%] max-md:top-[55%] md:left-[35%] md:top-[55%]">


            {/* Hover card */}
            <div className="pointer-events-none absolute bottom-14 left-1/2 w-[220px] -translate-x-1/2 translate-y-2.5 rounded-xl border border-foreground/15 bg-popover/95 p-2.5 opacity-0 shadow-[0_10px_30px_rgba(0,0,0,0.5)] backdrop-blur-lg transition-all duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-y-0 group-hover:opacity-100">
              <div className="flex items-center gap-2.5">
                {hotspotProduct.img && (
                  <div className="h-[50px] w-[50px] shrink-0 overflow-hidden rounded-lg bg-secondary">
                    <img
                      src={hotspotProduct.img}
                      alt={hotspotProduct.name}
                      className="h-full w-full object-cover"
                      crossOrigin="anonymous"
                    />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <h4 className="truncate text-xs font-bold text-foreground">
                    {hotspotProduct.name}
                  </h4>
                  <span className="text-sm font-bold text-brand">
                    {hotspotProduct.price}
                  </span>
                </div>
              </div>
              {/* Arrow */}
              <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 border-x-[6px] border-t-[6px] border-x-transparent border-t-popover/95" />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
