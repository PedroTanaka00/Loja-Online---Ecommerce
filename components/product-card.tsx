"use client"

import Image from "next/image"
import type { Product } from "@/lib/products"
import { formatPrice } from "@/lib/cart"
import { useCart } from "@/hooks/use-cart"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { ShoppingCart, Check, Zap, Star } from "lucide-react"
import { useState } from "react"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCart((state) => state.addItem)
  const [added, setAdded] = useState(false)

  const handleAddToCart = () => {
    addItem(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <Card className="group relative overflow-hidden bg-card/60 backdrop-blur-md border-primary/30 hover:border-secondary/50 transition-all duration-500 glow-hover h-full flex flex-col">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative aspect-square overflow-hidden bg-muted/30 -m-px">
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-40 group-hover:opacity-60 transition-opacity duration-500" />

        <div className="absolute top-0 left-0 w-16 h-16 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute bottom-0 right-0 w-16 h-16 bg-gradient-to-tl from-secondary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {product.stock < 10 && (
          <div className="absolute top-4 right-4 bg-gradient-to-r from-destructive to-secondary text-destructive-foreground text-xs font-bold px-4 py-2 rounded-full gold-glow flex items-center gap-1.5 animate-pulse">
            <Zap className="h-3.5 w-3.5" />
            Últimas unidades
          </div>
        )}
      </div>

      <CardContent className="relative p-7 space-y-4 flex-1 flex flex-col">
        <div className="flex items-center justify-between">
          <div className="text-xs font-bold text-accent uppercase tracking-widest">{product.category}</div>
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-3 w-3 fill-secondary text-secondary" />
            ))}
          </div>
        </div>

        <h3 className="font-bold text-2xl mb-2 line-clamp-1 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-primary group-hover:via-secondary group-hover:to-accent group-hover:bg-clip-text transition-all duration-500">
          {product.name}
        </h3>

        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed flex-1">{product.description}</p>

        <div className="flex items-baseline gap-3 pt-3">
          <div className="text-4xl font-black bg-gradient-to-r from-secondary via-accent to-secondary bg-clip-text text-transparent">
            {formatPrice(product.price)}
          </div>
        </div>
      </CardContent>

      <CardFooter className="relative p-7 pt-0">
        <Button
          onClick={handleAddToCart}
          className="w-full bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%] hover:bg-right transition-all duration-700 font-bold text-base py-7 glow group/btn shadow-2xl"
          disabled={product.stock === 0}
        >
          {added ? (
            <>
              <Check className="h-5 w-5 mr-2 animate-bounce" />
              Adicionado!
            </>
          ) : (
            <>
              <ShoppingCart className="h-5 w-5 mr-2 group-hover/btn:scale-125 transition-transform duration-300" />
              {product.stock === 0 ? "Sem estoque" : "Adicionar ao Carrinho"}
            </>
          )}
        </Button>
      </CardFooter>

      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-secondary/20 to-transparent blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </Card>
  )
}
