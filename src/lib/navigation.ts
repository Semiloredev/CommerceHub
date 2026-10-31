export const pagePaths = {
  Dashboard: '/dashboard',
  Products: '/products',
  Inventory: '/inventory',
  Orders: '/orders',
  Analytics: '/analytics',
  Customers: '/customers',
  Settings: '/settings',
} as const

export type CommerceHubPage = keyof typeof pagePaths

export const pathPages: Record<string, CommerceHubPage> = Object.fromEntries(
  Object.entries(pagePaths).map(([page, path]) => [path, page]),
) as Record<string, CommerceHubPage>

export function pageForPath(path: string): CommerceHubPage {
  const normalizedPath = path.length > 1 ? path.replace(/\/+$/, '') : path
  return pathPages[normalizedPath] ?? 'Dashboard'
}
