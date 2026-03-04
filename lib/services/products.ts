import type { Product, ProductVariant } from "@/lib/types"

const SPREADSHEET_CSV_URL =
  "https://docs.google.com/spreadsheets/u/0/d/1C7fjA6Heuk6dKUmw3HxT2xLWqlJTYMjyBTeijun1Hz0/export?format=csv&id=1C7fjA6Heuk6dKUmw3HxT2xLWqlJTYMjyBTeijun1Hz0&gid=0"

function slugifyCategory(raw: string): string {
  const s = raw
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")

  if (s === "carniceria" || s.includes("carne") || s.includes("sierra") || s.includes("picadora")) return "carniceria"
  if (s.includes("pan") || s.includes("horno-conv") || s.includes("amasadora") || s.includes("sobadora")) return "panaderia"
  if (s.includes("frio") || s.includes("heladera") || s.includes("freezer") || s.includes("exhibidora")) return "frio"
  if (s.includes("super") || s.includes("gondola") || s.includes("check") || s.includes("pasillo")) return "supermercado"
  if (s.includes("kiosco") || s.includes("caramel") || s.includes("cigarrera") || s.includes("balanza") || s.includes("cortadora")) return "kiosco"
  if (s.includes("roti") || s.includes("cocina") || s.includes("freidora") || s.includes("pizza") || s.includes("ralladora")) return "rotiseria"
  if (s.includes("hogar") || s.includes("casa") || s.includes("tv") || s.includes("lavarropa") || s.includes("licuadora")) return "hogar"
  return "otros"
}

function parseCSVLine(line: string): string[] {
  const result: string[] = []
  let current = ""
  let inQuotes = false

  for (let i = 0; i < line.length; i++) {
    const char = line[i]
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"'
        i++
      } else {
        inQuotes = !inQuotes
      }
    } else if (char === "," && !inQuotes) {
      result.push(current.trim())
      current = ""
    } else {
      current += char
    }
  }
  result.push(current.trim())
  return result
}

function parseCSV(csvText: string): Record<string, string>[] {
  const lines = csvText.split("\n").filter((l) => l.trim().length > 0)
  if (lines.length < 2) return []

  const headers = parseCSVLine(lines[0]).map((h) =>
    h.toLowerCase().trim().replace(/\s+/g, "_")
  )

  return lines.slice(1).map((line) => {
    const values = parseCSVLine(line)
    const row: Record<string, string> = {}
    headers.forEach((h, i) => {
      row[h] = values[i] || ""
    })
    return row
  })
}

function parseVariants(raw: string): ProductVariant[] {
  if (!raw || !raw.trim()) return []

  const variants: ProductVariant[] = []
  const entries = raw.split(";").map((s) => s.trim()).filter(Boolean)

  for (const entry of entries) {
    const parts = entry.split(",").map((s) => s.trim())
    if (parts[0]) {
      variants.push({
        name: parts[0],
        color: parts[1] || "#666666",
        photo: parts[2] || undefined,
      })
    }
  }

  return variants
}

function rowToProduct(row: Record<string, string>, index: number): Product {
  const rawCategory = row["categoria"] || row["category"] || row["rubro"] || ""
  const category = slugifyCategory(rawCategory)

  return {
    id: parseInt(row["id"] || String(index + 1), 10),
    name: row["nombre"] || row["name"] || row["producto"] || "Sin nombre",
    price: row["precio"] || row["price"] || "Consultar",
    category,
    categoryLabel: rawCategory || category,
    img: row["imagen"] || row["img"] || row["foto"] || row["image"] || "",
    variants: parseVariants(row["variantes"] || row["variants"] || ""),
    description: row["descripcion"] || row["description"] || "",
    brand: row["marca"] || row["brand"] || "",
  }
}

export async function fetchProducts(): Promise<Product[]> {
  const res = await fetch(SPREADSHEET_CSV_URL, {
    next: { revalidate: 60 },
  })

  if (!res.ok) {
    throw new Error(`Failed to fetch products: ${res.status}`)
  }

  const csvText = await res.text()
  const rows = parseCSV(csvText)
  return rows.map((row, i) => rowToProduct(row, i))
}
