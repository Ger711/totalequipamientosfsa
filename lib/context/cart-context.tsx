"use client"

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react"
import type { CartItem, Product, ProductVariant } from "@/lib/types"
import {
  addToCart,
  removeFromCart,
  incrementQty,
  decrementQty,
  clearAllCart,
  getCartTotal,
} from "@/lib/services/cart"

interface CartContextType {
  items: CartItem[]
  totalItems: number
  isOpen: boolean
  openCart: () => void
  closeCart: () => void
  toggleCart: () => void
  add: (product: Product, variant: ProductVariant | null) => void
  remove: (key: string) => void
  increment: (key: string) => void
  decrement: (key: string) => void
  clear: () => void
}

const CartContext = createContext<CartContextType | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isOpen, setIsOpen] = useState(false)

  const openCart = useCallback(() => setIsOpen(true), [])
  const closeCart = useCallback(() => setIsOpen(false), [])
  const toggleCart = useCallback(() => setIsOpen((prev) => !prev), [])

  const add = useCallback(
    (product: Product, variant: ProductVariant | null) => {
      setItems((prev) => addToCart(prev, product, variant))
    },
    []
  )

  const remove = useCallback((key: string) => {
    setItems((prev) => removeFromCart(prev, key))
  }, [])

  const increment = useCallback((key: string) => {
    setItems((prev) => incrementQty(prev, key))
  }, [])

  const decrement = useCallback((key: string) => {
    setItems((prev) => decrementQty(prev, key))
  }, [])

  const clear = useCallback(() => {
    setItems(clearAllCart())
  }, [])

  return (
    <CartContext.Provider
      value={{
        items,
        totalItems: getCartTotal(items),
        isOpen,
        openCart,
        closeCart,
        toggleCart,
        add,
        remove,
        increment,
        decrement,
        clear,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
