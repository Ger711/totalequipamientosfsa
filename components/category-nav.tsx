"use client"

import { CATEGORIES, type CategorySlug } from "@/lib/types"
import { cn } from "@/lib/utils"

interface CategoryNavProps {
  activeCategory: CategorySlug
  onCategoryChange: (slug: CategorySlug) => void
}

export function CategoryNav({
  activeCategory,
  onCategoryChange,
}: CategoryNavProps) {
  return (
    <nav className="flex justify-center px-4 py-7">
      <div className="inline-flex flex-wrap justify-center gap-2.5 rounded-xl border border-foreground/10 bg-foreground/[0.03] p-2.5 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.2)]">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.slug}
            onClick={() => onCategoryChange(cat.slug)}
            className={cn(
              "rounded-full border border-transparent px-4 py-2 text-[0.72rem] font-extrabold uppercase tracking-[1.2px] text-foreground/65 transition-all duration-200",
              "hover:border-foreground/14 hover:bg-foreground/[0.04] hover:text-foreground",
              activeCategory === cat.slug &&
                "border-brand/55 bg-brand/12 text-brand shadow-[0_0_0_4px_rgba(var(--brand-rgb),0.10)]"
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>
    </nav>
  )
}
