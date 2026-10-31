import { describe, expect, it } from 'vitest'
import { pageForPath, pagePaths } from './navigation'

describe('CommerceHub navigation', () => {
  it('maps every main page to a stable URL', () => {
    expect(pagePaths.Dashboard).toBe('/dashboard')
    expect(pagePaths.Products).toBe('/products')
    expect(pagePaths.Orders).toBe('/orders')
    expect(pagePaths.Settings).toBe('/settings')
    expect(Object.keys(pagePaths)).toHaveLength(7)
  })

  it('resolves known routes and safely falls back for unknown routes', () => {
    expect(pageForPath('/inventory')).toBe('Inventory')
    expect(pageForPath('/analytics')).toBe('Analytics')
    expect(pageForPath('/unknown')).toBe('Dashboard')
    expect(pageForPath('/products/')).toBe('Products')
    expect(pageForPath('/settings/')).toBe('Settings')
  })
})
