import { getAllProducts } from "@/lib/products"
import { ProductCard } from "@/components/product-card"
import { Header } from "@/components/header"
import { Sparkles, Zap, Star, TrendingUp, Shield, Truck, Award } from "lucide-react"

export default function HomePage() {
  const products = getAllProducts()

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse" />
      <div
        className="fixed bottom-0 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] animate-pulse"
        style={{ animationDelay: "1s" }}
      />
      <div
        className="fixed top-1/2 left-1/2 w-96 h-96 bg-accent/10 rounded-full blur-[120px] animate-pulse"
        style={{ animationDelay: "2s" }}
      />

      <Header />

      <main className="container relative py-16">
        <div className="mb-20 text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/10 border border-primary/30 text-sm font-semibold text-primary mb-6 float gold-glow">
            <Sparkles className="h-4 w-4" />
            Coleção Premium 2025
          </div>

          <h1 className="text-6xl md:text-8xl font-black mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent text-glow leading-tight">
            Nossos Produtos
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-light">
            Descubra uma seleção exclusiva dos melhores produtos com tecnologia de ponta e design sofisticado
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto pt-12">
            <div className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-card/40 border border-primary/20 backdrop-blur-sm hover:border-primary/40 transition-all duration-300 group">
              <div className="p-3 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                <Truck className="h-6 w-6 text-primary" />
              </div>
              <div className="text-sm font-semibold text-foreground">Frete Grátis</div>
              <div className="text-xs text-muted-foreground text-center">Acima de R$ 200</div>
            </div>

            <div className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-card/40 border border-secondary/20 backdrop-blur-sm hover:border-secondary/40 transition-all duration-300 group">
              <div className="p-3 rounded-full bg-secondary/10 group-hover:bg-secondary/20 transition-colors duration-300">
                <Shield className="h-6 w-6 text-secondary" />
              </div>
              <div className="text-sm font-semibold text-foreground">Compra Segura</div>
              <div className="text-xs text-muted-foreground text-center">Proteção total</div>
            </div>

            <div className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-card/40 border border-accent/20 backdrop-blur-sm hover:border-accent/40 transition-all duration-300 group">
              <div className="p-3 rounded-full bg-accent/10 group-hover:bg-accent/20 transition-colors duration-300">
                <Award className="h-6 w-6 text-accent" />
              </div>
              <div className="text-sm font-semibold text-foreground">Qualidade Premium</div>
              <div className="text-xs text-muted-foreground text-center">Produtos selecionados</div>
            </div>

            <div className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-card/40 border border-primary/20 backdrop-blur-sm hover:border-primary/40 transition-all duration-300 group">
              <div className="p-3 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <div className="text-sm font-semibold text-foreground">Melhor Preço</div>
              <div className="text-xs text-muted-foreground text-center">Garantia de preço</div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-6 pt-8">
            <div className="h-px w-32 bg-gradient-to-r from-transparent via-primary to-transparent" />
            <Star className="h-4 w-4 text-secondary animate-pulse" />
            <div className="h-2 w-2 rounded-full bg-primary glow" />
            <Star className="h-4 w-4 text-accent animate-pulse" style={{ animationDelay: "0.5s" }} />
            <div className="h-px w-32 bg-gradient-to-l from-transparent via-primary to-transparent" />
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-4xl font-bold text-center mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Produtos em Destaque
          </h2>
          <p className="text-center text-muted-foreground text-lg">
            Explore nossa coleção exclusiva de produtos premium
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="animate-in fade-in slide-in-from-bottom-8"
              style={{ animationDelay: `${index * 150}ms`, animationFillMode: "backwards" }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <div className="mt-32 text-center space-y-6 p-16 rounded-3xl bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 border border-primary/20 backdrop-blur-sm relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5" />
          <div className="relative z-10">
            <h2 className="text-5xl font-black mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Pronto para Começar?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Junte-se a milhares de clientes satisfeitos e descubra produtos incríveis
            </p>
            <div className="flex items-center justify-center gap-4">
              <div className="px-8 py-4 rounded-full bg-gradient-to-r from-primary to-secondary text-primary-foreground font-bold text-lg glow hover:scale-105 transition-transform duration-300 cursor-pointer">
                Ver Todos os Produtos
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="relative border-t border-primary/30 mt-32 bg-card/40 backdrop-blur-md">
        <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent" />
        <div className="container relative py-16 text-center">
          <div className="text-sm text-muted-foreground space-y-3">
            <p className="font-bold text-xl text-foreground bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              NEXUS STORE
            </p>
            <p className="text-base">© 2025 Todos os direitos reservados.</p>
            <div className="flex items-center justify-center gap-2 text-xs text-primary pt-2">
              <Zap className="h-3 w-3" />
              <span>Powered by Next.js & React</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
