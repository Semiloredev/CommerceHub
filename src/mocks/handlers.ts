import { http, HttpResponse } from 'msw'

export type ApiProduct = {
  id: number
  name: string
  category: string
  price: number
  stock: number
}

const products: ApiProduct[] = [
  { id: 1, name: 'Wireless Headphones', category: 'Electronics', price: 129, stock: 8 },
  { id: 2, name: 'Smart Watch Pro', category: 'Electronics', price: 249, stock: 24 },
]

export const handlers = [
  http.get('http://localhost/api/products', () => HttpResponse.json({ data: products })),
  http.get('http://localhost/api/orders', () => HttpResponse.json({ data: [] })),
]
