import { BRAND_LOGOS } from "@/lib/types"

export function BrandsSection() {
  return (
    <section className="mx-auto flex w-[92%] max-w-[1600px] justify-center border-b border-foreground/5 py-4">
      <div className="flex items-center gap-8 overflow-x-auto px-2.5 scrollbar-none">
        {BRAND_LOGOS.map((brand) => (
          <div
            key={brand.alt}
            className="shrink-0 opacity-60 grayscale brightness-[1.2] transition-all duration-300 hover:opacity-100 hover:grayscale-0 hover:brightness-100"
          >
            <img
              src={brand.src}
              alt={brand.alt}
              className="block h-[45px] w-auto object-contain"
              loading="lazy"
              crossOrigin="anonymous"
            />
          </div>
        ))}
      </div>
    </section>
  )
}
