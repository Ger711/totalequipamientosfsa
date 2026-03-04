"use client"

export function TopMarquee() {
  const text =
    "Equipa tu negocio en Cuotas Fijas! Consulta planes.     \u2022     Envios seguros a todo el pais. Embalaje bonificado."

  return (
    <div className="relative z-50 flex h-7 items-center overflow-hidden bg-brand font-sans text-[0.72rem] font-bold uppercase tracking-wide text-brand-foreground">
      <div
        className="flex shrink-0 whitespace-nowrap"
        style={{ animation: "marquee 25s linear infinite" }}
      >
        <span className="px-8">{text}</span>
        <span className="px-8">{text}</span>
        <span className="px-8">{text}</span>
        <span className="px-8">{text}</span>
      </div>
    </div>
  )
}
