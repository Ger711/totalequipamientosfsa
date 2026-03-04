import type { CartItem, Product, ProductVariant } from "@/lib/types"
import { WHATSAPP_PHONE } from "@/lib/types"

export function createCartKey(productId: number, variantName: string): string {
  return `${productId}::${variantName}`
}

export function addToCart(
  cart: CartItem[],
  product: Product,
  variant: ProductVariant | null
): CartItem[] {
  const variantName = variant?.name || "Unico"
  const key = createCartKey(product.id, variantName)
  const existing = cart.find((item) => item._key === key)

  if (existing) {
    return cart.map((item) =>
      item._key === key ? { ...item, qty: item.qty + 1 } : item
    )
  }

  return [
    ...cart,
    {
      id: product.id,
      name: product.name,
      price: product.price,
      img: variant?.photo || product.img,
      qty: 1,
      variant: variantName,
      _key: key,
    },
  ]
}

export function removeFromCart(cart: CartItem[], key: string): CartItem[] {
  return cart.filter((item) => item._key !== key)
}

export function incrementQty(cart: CartItem[], key: string): CartItem[] {
  return cart.map((item) =>
    item._key === key ? { ...item, qty: item.qty + 1 } : item
  )
}

export function decrementQty(cart: CartItem[], key: string): CartItem[] {
  return cart
    .map((item) =>
      item._key === key ? { ...item, qty: item.qty - 1 } : item
    )
    .filter((item) => item.qty > 0)
}

export function clearAllCart(): CartItem[] {
  return []
}

export function getCartTotal(cart: CartItem[]): number {
  return cart.reduce((acc, item) => acc + item.qty, 0)
}

export function buildWhatsAppUrl(cart: CartItem[]): string {
  let msg = "Hola *Total Equipamiento*, Quiero presupuesto:%0A%0A"
  cart.forEach((item) => {
    const v = item.variant && item.variant !== "Unico" ? ` (${item.variant})` : ""
    msg += `• x${item.qty} ${item.name}${v}%0A`
  })
  msg += "%0A¿Tienen Stock?"
  return `https://wa.me/${WHATSAPP_PHONE}?text=${msg}`
}
