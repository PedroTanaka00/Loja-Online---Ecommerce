// Dados dos produtos (mock data)
export interface Product {
  id: string
  name: string
  price: number
  description: string
  image: string
  category: string
  stock: number
}

export const products: Product[] = [
  {
    id: "1",
    name: "Tênis Esportivo Premium",
    price: 299.9,
    description: "Tênis confortável para corrida e caminhada, com tecnologia de amortecimento avançada.",
    image: "/premium-running-shoes.jpg",
    category: "Calçados",
    stock: 15,
  },
  {
    id: "2",
    name: "Camiseta Básica Cotton",
    price: 79.9,
    description: "Camiseta 100% algodão, confortável e durável. Disponível em várias cores.",
    image: "/basic-cotton-tshirt.jpg",
    category: "Roupas",
    stock: 30,
  },
  {
    id: "3",
    name: "Mochila Executiva",
    price: 189.9,
    description: "Mochila resistente com compartimento para notebook até 15.6 polegadas.",
    image: "/executive-backpack.png",
    category: "Acessórios",
    stock: 20,
  },
  {
    id: "4",
    name: "Relógio Digital Smart",
    price: 449.9,
    description: "Smartwatch com monitor cardíaco, GPS e resistência à água.",
    image: "/digital-smartwatch.jpg",
    category: "Eletrônicos",
    stock: 10,
  },
  {
    id: "5",
    name: "Fone Bluetooth Premium",
    price: 349.9,
    description: "Fone de ouvido sem fio com cancelamento de ruído ativo.",
    image: "/bluetooth-headphones.png",
    category: "Eletrônicos",
    stock: 25,
  },
  {
    id: "6",
    name: "Jaqueta Jeans Clássica",
    price: 259.9,
    description: "Jaqueta jeans tradicional, perfeita para qualquer ocasião.",
    image: "/classic-denim-jacket.png",
    category: "Roupas",
    stock: 18,
  },
]

// Função para buscar todos os produtos
export function getAllProducts(): Product[] {
  return products
}

// Função para buscar produto por ID
export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id)
}

// Função para buscar produtos por categoria
export function getProductsByCategory(category: string): Product[] {
  return products.filter((product) => product.category === category)
}
