import Link from "next/link"
import { CheckCircle, Home } from "lucide-react"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container py-8">
        <div className="flex flex-col items-center justify-center min-h-[60vh]">
          <Card className="p-8 max-w-md w-full text-center">
            <div className="flex justify-center mb-4">
              <div className="rounded-full bg-green-100 p-3">
                <CheckCircle className="h-12 w-12 text-green-600" />
              </div>
            </div>

            <h1 className="text-3xl font-bold mb-2">Pedido Confirmado!</h1>
            <p className="text-muted-foreground mb-6">
              Seu pedido foi realizado com sucesso. Você receberá um e-mail de confirmação em breve.
            </p>

            <div className="bg-muted p-4 rounded-lg mb-6">
              <p className="text-sm text-muted-foreground mb-1">Número do pedido</p>
              <p className="font-mono font-bold text-lg">#{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
            </div>

            <Link href="/">
              <Button className="w-full" size="lg">
                <Home className="h-4 w-4 mr-2" />
                Voltar para a loja
              </Button>
            </Link>
          </Card>
        </div>
      </main>
    </div>
  )
}
