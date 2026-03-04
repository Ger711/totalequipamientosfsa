"use client"

import { Search, ShoppingBag } from "lucide-react"
import { useCart } from "@/lib/context/cart-context"

interface SiteHeaderProps {
  searchTerm: string
  onSearchChange: (value: string) => void
}

export function SiteHeader({ searchTerm, onSearchChange }: SiteHeaderProps) {
  const { totalItems, toggleCart } = useCart()

  return (
    <header className="sticky top-0 z-40 border-b border-foreground/10 bg-background/78 backdrop-blur-xl">
      <div className="mx-auto flex w-[92%] max-w-[1600px] items-center justify-between gap-4 py-3.5">
        {/* Desktop Search */}
        <div className="relative hidden flex-1 md:block">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Que equipamiento buscas?"
            className="w-full rounded-full border border-foreground/10 bg-foreground/[0.04] py-2.5 pl-11 pr-4 text-sm text-foreground shadow-[inset_0_0_0_1px_rgba(0,0,0,0.15)] transition-all duration-200 placeholder:text-muted-foreground focus:border-brand/55 focus:shadow-[0_0_0_4px_rgba(var(--brand-rgb),0.14)] focus:outline-none"
          />
        </div>

        {/* Logo */}
        <div className="flex shrink-0 items-center md:flex-1 md:justify-center">
          <a href="#">
            <img
              src="https://i.postimg.cc/1R88VdQv/Marca-Total-Equipamiento.png"
              alt="Total Equipamiento"
              className="h-[45px] w-auto drop-shadow-[0_0_10px_rgba(var(--brand-rgb),0.20)] md:h-[55px]"
              crossOrigin="anonymous"
            />
          </a>
        </div>

        {/* Mobile Search + Cart */}
        <div className="flex flex-1 items-center justify-end gap-3">
          <div className="relative flex-1 md:hidden">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Buscar..."
              className="w-full rounded-full border border-foreground/10 bg-foreground/[0.04] py-2.5 pl-9 pr-3 text-xs text-foreground transition-all duration-200 placeholder:text-muted-foreground focus:border-brand/55 focus:outline-none"
            />
          </div>

          <button
            onClick={toggleCart}
            className="relative inline-flex shrink-0 items-center justify-center rounded-xl border border-foreground/10 bg-foreground/[0.03] p-2.5 text-foreground transition-all duration-200 hover:-translate-y-px hover:border-brand/55 hover:text-brand hover:shadow-[0_0_0_4px_rgba(var(--brand-rgb),0.12)]"
            aria-label="Abrir carrito"
          >
            <ShoppingBag className="h-5 w-5" />
            {totalItems > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full border border-background/25 bg-brand px-1.5 text-[0.65rem] font-black text-brand-foreground shadow-[0_8px_22px_rgba(var(--brand-rgb),0.22)]">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
