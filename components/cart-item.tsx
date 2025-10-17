"use client"

import Image from "next/image"
import { Minus, Plus, Trash2 } from "lucide-react"
import type { CartItem } from "@/lib/cart"
import { formatPrice } from "@/lib/cart"
import { useCart } from "@/hooks/use-cart"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface CartItemProps {
  item: CartItem
}

export function CartItemComponent({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCart()

  const handleDecrease = () => {
    if (item.quantity > 1) {
      updateQuantity(item.product.id, item.quantity - 1)
    }
  }

  const handleIncrease = () => {
    if (item.quantity < item.product.stock) {
      updateQuantity(item.product.id, item.quantity + 1)
    }
  }

  const subtotal = item.product.price * item.quantity

  return (
    <Card className="p-4">
      <div className="flex gap-4">
        <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-md bg-muted">
          <Image src={item.product.image || "/placeholder.svg"} alt={item.product.name} fill className="object-cover" />
        </div>

        <div className="flex flex-1 flex-col justify-between">
          <div>
            <div className="flex justify-between">
              <div>
                <h3 className="font-semibold">{item.product.name}</h3>
                <p className="text-sm text-muted-foreground">{item.product.category}</p>
              </div>
              <Button variant="ghost" size="icon" onClick={() => removeItem(item.product.id)} className="h-8 w-8">
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={handleDecrease}
                disabled={item.quantity <= 1}
                className="h-8 w-8 bg-transparent"
              >
                <Minus className="h-3 w-3" />
              </Button>
              <span className="w-12 text-center font-medium">{item.quantity}</span>
              <Button
                variant="outline"
                size="icon"
                onClick={handleIncrease}
                disabled={item.quantity >= item.product.stock}
                className="h-8 w-8"
              >
                <Plus className="h-3 w-3" />
              </Button>
            </div>

            <div className="text-right">
              <div className="text-sm text-muted-foreground">{formatPrice(item.product.price)} cada</div>
              <div className="font-bold text-lg">{formatPrice(subtotal)}</div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
