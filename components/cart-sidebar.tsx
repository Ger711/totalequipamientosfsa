"use client"

import { useEffect, useCallback } from "react"
import { X, Trash2, Minus, Plus } from "lucide-react"
import { useCart } from "@/lib/context/cart-context"
import { buildWhatsAppUrl } from "@/lib/services/cart"

export function CartSidebar() {
  const { items, isOpen, closeCart, increment, decrement, remove, clear } =
    useCart()

  const handleEscape = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) closeCart()
    },
    [isOpen, closeCart]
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

  const handleWhatsApp = () => {
    if (items.length === 0) return
    window.open(buildWhatsAppUrl(items), "_blank")
  }

  const handleClear = () => {
    if (items.length > 0 && confirm("Vaciar presupuesto?")) {
      clear()
    }
  }

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 z-[1500] bg-background/72 backdrop-blur-md transition-opacity duration-300 ${
          isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={closeCart}
      />

      {/* Sidebar */}
      <aside
        className={`fixed right-0 top-0 z-[2000] flex h-screen w-full max-w-[390px] flex-col border-l border-foreground/12 bg-background/92 backdrop-blur-xl transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!isOpen}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-foreground/10 px-4 py-4">
          <h5 className="text-base font-black tracking-[0.3px] text-foreground">
            Mi Presupuesto
          </h5>
          <button
            onClick={closeCart}
            className="rounded-xl border border-foreground/12 bg-foreground/[0.03] p-2 font-black text-foreground transition-all duration-200 hover:border-brand/55 hover:text-brand hover:shadow-[0_0_0_4px_rgba(var(--brand-rgb),0.10)]"
            aria-label="Cerrar carrito"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <p className="mt-12 text-center font-bold text-foreground/45">
              Tu lista esta vacia.
            </p>
          ) : (
            <div className="flex flex-col gap-3.5">
              {items.map((item) => (
                <div
                  key={item._key}
                  className="flex items-start gap-3.5 border-b border-foreground/8 pb-3.5"
                >
                  <img
                    src={
                      item.img ||
                      "https://via.placeholder.com/60x60/222222/e48321?text=+"
                    }
                    alt={item.name}
                    className="h-[54px] w-[54px] shrink-0 rounded-xl border border-foreground/10 bg-foreground/[0.03] object-cover"
                    crossOrigin="anonymous"
                  />
                  <div className="min-w-0 flex-1">
                    <h4 className="text-[0.82rem] font-black leading-tight tracking-[0.2px] text-foreground">
                      {item.name}{" "}
                      <span className="font-black text-foreground/55">
                        ({item.variant || "Unico"})
                      </span>
                    </h4>
                    <div className="mt-1 text-sm font-extrabold text-brand">
                      {item.price || "Consultar"}
                    </div>
                    <div className="mt-2 flex items-center gap-2.5">
                      <button
                        onClick={() => decrement(item._key)}
                        className="flex h-[30px] w-[30px] items-center justify-center rounded-full border border-foreground/14 bg-foreground/[0.03] font-black text-foreground transition-all duration-200 hover:border-brand/55 hover:text-brand hover:shadow-[0_0_0_4px_rgba(var(--brand-rgb),0.10)]"
                        aria-label="Restar"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="min-w-[22px] text-center font-black text-foreground">
                        {item.qty}
                      </span>
                      <button
                        onClick={() => increment(item._key)}
                        className="flex h-[30px] w-[30px] items-center justify-center rounded-full border border-foreground/14 bg-foreground/[0.03] font-black text-foreground transition-all duration-200 hover:border-brand/55 hover:text-brand hover:shadow-[0_0_0_4px_rgba(var(--brand-rgb),0.10)]"
                        aria-label="Sumar"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => remove(item._key)}
                    className="shrink-0 rounded-lg border border-foreground/8 bg-foreground/[0.02] p-2 text-destructive transition-all duration-200 hover:border-destructive/55 hover:shadow-[0_0_0_4px_rgba(255,77,77,0.12)]"
                    aria-label="Quitar"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-col gap-4 border-t border-foreground/10 bg-background px-4 pb-[calc(30px+env(safe-area-inset-bottom))] pt-4">
          <button
            onClick={handleWhatsApp}
            disabled={items.length === 0}
            className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-brand px-4 py-4 text-[0.95rem] font-black uppercase text-brand-foreground shadow-[0_10px_30px_rgba(var(--brand-rgb),0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_15px_40px_rgba(var(--brand-rgb),0.35)] active:scale-[0.98] disabled:opacity-50"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            CONSULTAR DISPONIBILIDAD
          </button>
          <button
            onClick={handleClear}
            className="flex items-center justify-center gap-2 self-center text-sm font-bold text-foreground/40 transition-colors duration-200 hover:text-destructive"
          >
            <Trash2 className="h-3 w-3" /> Vaciar lista
          </button>
        </div>
      </aside>
    </>
  )
}
