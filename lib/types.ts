export interface ProductVariant {
  name: string
  color: string
  photo?: string
}

export interface Product {
  id: number
  name: string
  price: string
  category: string
  categoryLabel: string
  img: string
  variants: ProductVariant[]
  description: string
  brand: string
}

export interface CartItem {
  id: number
  name: string
  price: string
  img: string
  qty: number
  variant: string
  _key: string
}

export type CategorySlug =
  | "all"
  | "carniceria"
  | "panaderia"
  | "frio"
  | "supermercado"
  | "kiosco"
  | "rotiseria"
  | "hogar"

export interface CategoryTab {
  slug: CategorySlug
  label: string
}

export const CATEGORIES: CategoryTab[] = [
  { slug: "all", label: "Todos" },
  { slug: "carniceria", label: "Carniceria" },
  { slug: "panaderia", label: "Panaderia" },
  { slug: "frio", label: "Frio" },
  { slug: "supermercado", label: "Super" },
  { slug: "kiosco", label: "Kiosco" },
  { slug: "rotiseria", label: "Rotiseria" },
  { slug: "hogar", label: "Hogar" },
]

export const BRAND_LOGOS = [
  { src: "https://i.postimg.cc/GtWypWmr/fam-logo.png", alt: "Moretti" },
  { src: "https://i.postimg.cc/PJQLQ2W3/Mesa-de-trabajo-2.png", alt: "Briket" },
  { src: "https://i.postimg.cc/mkycy8Ym/Mesa-de-trabajo-3.png", alt: "Sol Real" },
  { src: "https://i.postimg.cc/QCJBJ0Qn/Mesa-de-trabajo-4.png", alt: "Pauna" },
  { src: "https://i.postimg.cc/d3j7j42N/Mesa-de-trabajo-5.png", alt: "Liguori" },
  { src: "https://i.postimg.cc/L53q3Nt7/Mesa-de-trabajo-6.png", alt: "Systel" },
  { src: "https://i.postimg.cc/Y0z4zbNB/Mesa-de-trabajo-7.png", alt: "Kretz" },
  { src: "https://i.postimg.cc/x83k3tvB/Mesa-de-trabajo-8.png", alt: "Drean" },
]

export const WHATSAPP_PHONE = "5493704337237"
