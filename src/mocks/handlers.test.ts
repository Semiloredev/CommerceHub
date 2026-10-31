import { describe, expect, it } from 'vitest'

describe('MSW mock API', () => {
  it('returns typed sample products from the products endpoint', async () => {
    const response = await fetch('http://localhost/api/products')
    const result = await response.json() as { data: Array<{ id: number; name: string; stock: number }> }
    expect(response.ok).toBe(true)
    expect(result.data.length).toBeGreaterThan(0)
    expect(result.data[0]).toHaveProperty('name')
    expect(result.data[0]).toHaveProperty('stock')
  })

  it('returns an order collection from the orders endpoint', async () => {
    const response = await fetch('http://localhost/api/orders')
    const result = await response.json() as { data: unknown[] }
    expect(response.ok).toBe(true)
    expect(Array.isArray(result.data)).toBe(true)
  })
})
