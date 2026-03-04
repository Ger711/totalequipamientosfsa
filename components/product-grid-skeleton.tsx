export function ProductGridSkeleton() {
  return (
    <div className="mx-auto grid w-[92%] max-w-[1600px] grid-cols-2 gap-x-4 gap-y-0 pt-2.5 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 9 }).map((_, i) => (
        <div
          key={i}
          className="mb-8 overflow-hidden rounded-2xl border border-foreground/10 bg-foreground/[0.02] shadow-[0_14px_55px_rgba(0,0,0,0.35)]"
        >
          <div
            className="aspect-square"
            style={{
              background:
                "linear-gradient(90deg, rgba(255,255,255,0.03), rgba(255,255,255,0.08), rgba(255,255,255,0.03))",
              backgroundSize: "200% 100%",
              animation: "shimmer 1.3s linear infinite",
            }}
          />
          <div className="border-t border-foreground/8 bg-background/35 p-3.5">
            <div
              className="mb-2.5 h-3 w-[45%] rounded-full"
              style={{
                background:
                  "linear-gradient(90deg, rgba(255,255,255,0.03), rgba(255,255,255,0.10), rgba(255,255,255,0.03))",
                backgroundSize: "200% 100%",
                animation: "shimmer 1.3s linear infinite",
              }}
            />
            <div
              className="mb-2 h-3 w-[75%] rounded-full"
              style={{
                background:
                  "linear-gradient(90deg, rgba(255,255,255,0.03), rgba(255,255,255,0.10), rgba(255,255,255,0.03))",
                backgroundSize: "200% 100%",
                animation: "shimmer 1.3s linear infinite",
              }}
            />
            <div
              className="h-3 w-[60%] rounded-full"
              style={{
                background:
                  "linear-gradient(90deg, rgba(255,255,255,0.03), rgba(255,255,255,0.10), rgba(255,255,255,0.03))",
                backgroundSize: "200% 100%",
                animation: "shimmer 1.3s linear infinite",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
