// Gerenciamento do carrinho de compras
import type { Product } from "./products"

export interface CartItem {
  product: Product
  quantity: number
}

// Função para formatar preço em Real
export function formatPrice(price: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(price)
}

// Função para calcular total do carrinho
export function calculateCartTotal(items: CartItem[]): number {
  return items.reduce((total, item) => {
    return total + item.product.price * item.quantity
  }, 0)
}
