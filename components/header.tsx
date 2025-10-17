"use client"

import Link from "next/link"
import { ShoppingCart, Sparkles } from "lucide-react"
import { useCart } from "@/hooks/use-cart"
import { Button } from "@/components/ui/button"

export function Header() {
  const itemCount = useCart((state) => state.getItemCount())

  return (
    <header className="sticky top-0 z-50 w-full border-b border-primary/20 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5" />

      <div className="relative flex h-20 items-center justify-between px-6 md:px-12 lg:px-20">
        <Link href="/" className="flex items-center gap-3 font-bold text-2xl group">
          <div className="relative">
            <Sparkles className="h-8 w-8 text-primary group-hover:text-secondary transition-colors duration-300" />
            <div className="absolute inset-0 blur-xl bg-primary/50 group-hover:bg-secondary/50 transition-colors duration-300" />
          </div>
          <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent group-hover:text-glow transition-all duration-300">
            NEXUS STORE
          </span>
        </Link>

        <nav className="flex items-center gap-8">
          <Link
            href="/"
            className="text-sm font-medium text-muted-foreground hover:text-primary transition-all duration-300 hover:text-glow relative group"
          >
            Produtos
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-secondary group-hover:w-full transition-all duration-300" />
          </Link>

          <Link href="/carrinho">
            <Button
              variant="outline"
              size="lg"
              className="relative bg-card/50 border-primary/30 hover:border-primary hover:bg-primary/10 transition-all duration-300 glow-hover group"
            >
              <ShoppingCart className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform duration-300" />
              <span className="font-semibold">Carrinho</span>
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-gradient-to-br from-secondary to-primary text-primary-foreground text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center pulse-glow animate-bounce">
                  {itemCount}
                </span>
              )}
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  )
}
