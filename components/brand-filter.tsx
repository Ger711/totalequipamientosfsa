"use client"

import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface BrandFilterProps {
  brands: string[]
  activeBrand: string
  onBrandChange: (brand: string) => void
}

export function BrandFilter({
  brands,
  activeBrand,
  onBrandChange,
}: BrandFilterProps) {
  if (brands.length === 0) return null

  return (
    <div className="flex justify-center px-4 pb-4">
      <div className="relative">
        <select
          value={activeBrand}
          onChange={(e) => onBrandChange(e.target.value)}
          className={cn(
            "appearance-none rounded-full border bg-background py-2 pl-4 pr-10 text-[0.72rem] font-extrabold uppercase tracking-[1.2px] transition-all duration-200 outline-none",
            activeBrand !== "all"
              ? "border-brand/55 bg-brand/12 text-brand shadow-[0_0_0_4px_rgba(var(--brand-rgb),0.10)]"
              : "border-foreground/10 text-foreground/65 hover:border-foreground/14 hover:bg-foreground/[0.04] hover:text-foreground"
          )}
          style={{ colorScheme: "dark" }}
        >
          <option value="all" className="bg-background text-brand">Todas las marcas</option>
          {brands.map((brand) => (
            <option key={brand} value={brand} className="bg-background text-brand">
              {brand}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-foreground/50" />
      </div>
    </div>
  )
}
