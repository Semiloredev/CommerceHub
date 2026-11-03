import { useMemo, useReducer, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useLocation, useNavigate } from 'react-router-dom'
import { useHead } from '@unhead/react'
import { pageForPath, pagePaths } from './lib/navigation'
import type { FormEvent, ReactNode } from 'react'
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  ChartNoAxesCombined,
  Users,
  Settings,
  Search,
  Bell,
  ChevronDown,
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  Boxes,
  ClipboardList,
  TrendingUp,
  Menu,
  X,
  CalendarDays,
  MoreHorizontal,
  Plus,
  Pencil,
  Trash2,
  XCircle,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import './App.css'
import './Products.css'
import { ManagementPage } from './ManagementPages'

const navigation = [
  { label: 'Dashboard', icon: LayoutDashboard },
  { label: 'Products', icon: Package },
  { label: 'Inventory', icon: Boxes },
  { label: 'Orders', icon: ShoppingCart },
  { label: 'Analytics', icon: ChartNoAxesCombined },
  { label: 'Customers', icon: Users },
]

const salesData = [
  { day: 'Mon', sales: 4200 },
  { day: 'Tue', sales: 6100 },
  { day: 'Wed', sales: 4800 },
  { day: 'Thu', sales: 7900 },
  { day: 'Fri', sales: 6500 },
  { day: 'Sat', sales: 9200 },
  { day: 'Sun', sales: 8100 },
]

const initialOrders = [
  {
    id: '#ORD-1042',
    customer: 'Oroge Simi',
    product: 'Wireless Headphones',
    date: 'Oct 22, 2026',
    amount: '$129.00',
    status: 'Delivered',
  },
  {
    id: '#ORD-1041',
    customer: 'Semilore Banjo',
    product: 'Smart Watch Pro',
    date: 'Oct 22, 2026',
    amount: '$249.00',
    status: 'Processing',
  },
  {
    id: '#ORD-1040',
    customer: 'Anifowose Peter',
    product: 'Minimal Backpack',
    date: 'Oct 21, 2026',
    amount: '$89.00',
    status: 'Pending',
  },
  {
    id: '#ORD-1039',
    customer: 'Lolade Adeyemi',
    product: 'Running Sneakers',
    date: 'Oct 21, 2026',
    amount: '$115.00',
    status: 'Delivered',
  },
  {
    id: '#ORD-1038',
    customer: 'Tosin Adebayo',
    product: 'Mechanical Keyboard',
    date: 'Oct 20, 2026',
    amount: '$159.00',
    status: 'Cancelled',
  },
]

const inventory = [
  {
    name: 'Wireless Headphones',
    category: 'Electronics',
    stock: 8,
    initials: 'WH',
  },
  {
    name: 'Smart Watch Pro',
    category: 'Electronics',
    stock: 24,
    initials: 'SW',
  },
  {
    name: 'Minimal Backpack',
    category: 'Accessories',
    stock: 5,
    initials: 'MB',
  },
  {
    name: 'Running Sneakers',
    category: 'Footwear',
    stock: 42,
    initials: 'RS',
  },
]

type UserRole = 'Administrator' | 'Manager' | 'Staff'
type RoleAction = { type: 'change-role'; role: UserRole }
function roleReducer(role: UserRole, action: RoleAction): UserRole {
  return action.type === 'change-role' ? action.role : role
}

function App() {
  const [role, dispatchRole] = useReducer(roleReducer, 'Administrator')
  const location = useLocation()
  const navigate = useNavigate()
  const activePage = pageForPath(location.pathname)
  const setActivePage = (page: string) => navigate(pagePaths[page as keyof typeof pagePaths] ?? '/dashboard')
  useHead({ title: `CommerceHub | ${activePage}`, meta: [{ name: 'description', content: `CommerceHub ${activePage.toLowerCase()} and e-commerce administration dashboard.` }] })
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [search, setSearch] = useState('')

  const filteredOrders = useMemo(() => {
    const query = search.trim().toLowerCase()

    if (!query) {
      return initialOrders
    }

    return initialOrders.filter((order) =>
      `${order.id} ${order.customer} ${order.product}`
        .toLowerCase()
        .includes(query),
    )
  }, [search])

  return (
    <div className="app-shell">
      {mobileMenuOpen && (
        <button
          className="mobile-overlay"
          aria-label="Close navigation menu"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      <aside
        className={`sidebar ${
          mobileMenuOpen ? 'sidebar-open' : ''
        }`}
      >
        <div className="brand">
          <div className="brand-mark">C</div>

          <span>
            commerce<span className="brand-light">hub</span>
          </span>

          <button
            className="icon-button sidebar-close"
            aria-label="Close menu"
            onClick={() => setMobileMenuOpen(false)}
          >
            <X size={19} />
          </button>
        </div>

        <div className="workspace-label">WORKSPACE</div>

        <nav className="navigation" aria-label="Main navigation">
          {navigation.filter(({ label }) => role === 'Administrator' || (role === 'Manager' ? label !== 'Customers' : ['Dashboard', 'Orders'].includes(label))).map(({ label, icon: Icon }) => (
            <button
              key={label}
              className={`nav-item ${
                activePage === label ? 'nav-item-active' : ''
              }`}
              onClick={() => {
                setActivePage(label)
                setMobileMenuOpen(false)
              }}
            >
              <Icon size={19} strokeWidth={1.8} />

              <span>{label}</span>

              {label === 'Orders' && (
                <span className="nav-count">12</span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="workspace-label">PREFERENCES</div>

          {role === 'Administrator' && <button
            className={`nav-item ${activePage === 'Settings' ? 'nav-item-active' : ''}`}
            onClick={() => setActivePage('Settings')}
          >
            <Settings size={19} strokeWidth={1.8} />
            <span>Settings</span>
          </button>}

          <div className="sidebar-help">
            <div className="help-icon">?</div>

            <div>
              <strong>Need help?</strong>
              <p>Visit our support center</p>

              <button
                onClick={() =>
                  window.alert('Support center coming soon.')
                }
              >
                Get support →
              </button>
            </div>
          </div>

          <div className="sidebar-user">
            <div className="avatar avatar-purple">KP</div>

            <div className="user-details">
              <strong>Store Administrator</strong>
              <span>Administrator account</span>
            </div>

            <MoreHorizontal size={20} />
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <button
            className="icon-button mobile-menu-button"
            aria-label="Open navigation menu"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={22} />
          </button>

          <div className="breadcrumb">
            <span>Workspace</span>
            <span className="breadcrumb-divider">/</span>
            <strong>{activePage}</strong>
          </div>

          <div className="topbar-actions">
            <label className="role-switcher flex items-center gap-2">
              <span className="sr-only">View as role</span>
              <select aria-label="View as role" value={role} onChange={(event) => dispatchRole({ type: 'change-role', role: event.target.value as UserRole })}>
                <option>Administrator</option><option>Manager</option><option>Staff</option>
              </select>
            </label>
            <label className="search-box">
              <Search size={18} />

              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search orders..."
                aria-label="Search orders"
              />
            </label>

            <button
              className="icon-button notification-button"
              aria-label="Notifications"
            >
              <Bell size={20} />
              <span />
            </button>

            <div className="topbar-divider" />

            <button
              className="profile-button"
              onClick={() => setActivePage('Settings')}
            >
              <div className="avatar avatar-purple">SA</div>
              <span>Admin</span>
              <ChevronDown size={16} />
            </button>
          </div>
        </header>

        {activePage === 'Products' ? <ProductsPage /> : activePage === 'Dashboard' ? <div className="page-content">
          <section className="page-heading">
            <div>
              <div className="eyebrow">
                THURSDAY, OCTOBER 22, 2026
              </div>

              <h1>
                Good morning! <span>✦</span>
              </h1>

              <p>Here's what's happening with your store today.</p>
            </div>

            <button className="date-button">
              <CalendarDays size={17} />
              Last 7 days
              <ChevronDown size={15} />
            </button>
          </section>

          <section
            className="stats-grid"
            aria-label="Store statistics"
          >
            <StatCard
              label="Total Revenue"
              value="$48,294.00"
              change="+12.8%"
              positive
              icon={<DollarSign size={20} />}
              detail="vs. previous 7 days"
            />

            <StatCard
              label="Total Orders"
              value="1,429"
              change="+8.2%"
              positive
              icon={<ShoppingCart size={20} />}
              detail="vs. previous 7 days"
            />

            <StatCard
              label="Products Sold"
              value="2,854"
              change="+4.6%"
              positive
              icon={<Boxes size={20} />}
              detail="vs. previous 7 days"
            />

            <StatCard
              label="Pending Orders"
              value="38"
              change="-2.4%"
              positive={false}
              icon={<ClipboardList size={20} />}
              detail="vs. previous 7 days"
            />
          </section>

          <section className="middle-grid">
            <div className="panel sales-panel">
              <div className="panel-heading">
                <div>
                  <h2>Sales Overview</h2>
                  <p>Track your store's performance over time.</p>
                </div>

                <button className="subtle-button">
                  This week <ChevronDown size={15} />
                </button>
              </div>

              <div className="sales-total">
                <strong>$32,840.00</strong>

                <span className="trend-pill">
                  <TrendingUp size={14} />
                  12.8%
                </span>

                <span className="muted">vs. last week</span>
              </div>

              <div className="chart-container">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={salesData}
                    margin={{
                      top: 10,
                      right: 8,
                      left: -15,
                      bottom: 0,
                    }}
                  >
                    <defs>
                      <linearGradient
                        id="salesGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#5b55e7"
                          stopOpacity={0.2}
                        />

                        <stop
                          offset="95%"
                          stopColor="#5b55e7"
                          stopOpacity={0.01}
                        />
                      </linearGradient>
                    </defs>

                    <CartesianGrid
                      stroke="#ececf2"
                      strokeDasharray="4 5"
                      vertical={false}
                    />

                    <XAxis
                      dataKey="day"
                      axisLine={false}
                      tickLine={false}
                      tick={{
                        fill: '#85869a',
                        fontSize: 12,
                      }}
                      dy={10}
                    />

                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{
                        fill: '#85869a',
                        fontSize: 11,
                      }}
                      tickFormatter={(value: number) =>
                        `$${value / 1000}k`
                      }
                    />

                    <Tooltip
                      formatter={(value) => [
                        `$${Number(value).toLocaleString()}`,
                        'Sales',
                      ]}
                    />

                    <Area
                      type="monotone"
                      dataKey="sales"
                      stroke="#5b55e7"
                      strokeWidth={2.5}
                      fill="url(#salesGradient)"
                      activeDot={{
                        r: 5,
                        fill: '#5b55e7',
                      }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="chart-legend">
                <span>
                  <i className="legend-dot" />
                  Sales revenue
                </span>

                <span>Sample data</span>
              </div>
            </div>

            <div className="panel channel-panel">
              <div className="panel-heading">
                <div>
                  <h2>Sales by Channel</h2>
                  <p>Where your sales come from.</p>
                </div>

                <button
                  className="icon-button"
                  aria-label="More channel options"
                >
                  <MoreHorizontal size={20} />
                </button>
              </div>

              <div className="channel-total">
                <strong>$48,294</strong>

                <span className="trend-pill">
                  <TrendingUp size={14} />
                  12.8%
                </span>
              </div>

              <div className="channel-bar">
                <div className="channel-segment channel-web" />
                <div className="channel-segment channel-mobile" />
                <div className="channel-segment channel-market" />
              </div>

              <div className="channel-list">
                <ChannelRow
                  label="Website"
                  percentage="58.4%"
                  amount="$28,203"
                  className="channel-web"
                />

                <ChannelRow
                  label="Mobile App"
                  percentage="27.6%"
                  amount="$13,329"
                  className="channel-mobile"
                />

                <ChannelRow
                  label="Marketplace"
                  percentage="14.0%"
                  amount="$6,762"
                  className="channel-market"
                />
              </div>

              <button
                className="text-link"
                onClick={() => setActivePage('Analytics')}
              >
                View analytics <ArrowUpRight size={15} />
              </button>
            </div>
          </section>

          <section className="bottom-grid">
            <div className="panel orders-panel">
              <div className="panel-heading">
                <div>
                  <h2>Recent Orders</h2>

                  <p>
                    You have <strong>12 new orders</strong> to review.
                  </p>
                </div>

                <button
                  className="text-link"
                  onClick={() => setActivePage('Orders')}
                >
                  View all <ArrowUpRight size={15} />
                </button>
              </div>

              <div className="table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>ORDER</th>
                      <th>CUSTOMER / PRODUCT</th>
                      <th>DATE</th>
                      <th>AMOUNT</th>
                      <th>STATUS</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredOrders.map((order) => (
                      <tr key={order.id}>
                        <td className="order-id">{order.id}</td>

                        <td>
                          <strong className="customer-name">
                            {order.customer}
                          </strong>

                          <span className="product-name">
                            {order.product}
                          </span>
                        </td>

                        <td className="date-cell">{order.date}</td>

                        <td className="amount-cell">
                          {order.amount}
                        </td>

                        <td>
                          <span
                            className={`status-badge status-${order.status.toLowerCase()}`}
                          >
                            <i />
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}

                    {filteredOrders.length === 0 && (
                      <tr>
                        <td colSpan={5} className="empty-state">
                          No matching orders found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="table-footer">
                Showing {filteredOrders.length} of{' '}
                {initialOrders.length} recent orders

                <button onClick={() => setSearch('')}>
                  Clear search
                </button>
              </div>
            </div>

            <div className="panel inventory-panel">
              <div className="panel-heading">
                <div>
                  <h2>Inventory Status</h2>
                  <p>Keep an eye on your stock.</p>
                </div>

                <button
                  className="icon-button"
                  aria-label="Inventory options"
                >
                  <MoreHorizontal size={20} />
                </button>
              </div>

              <div className="inventory-alert">
                <div className="alert-symbol">
                  <Package size={17} />
                </div>

                <div>
                  <strong>2 products running low</strong>
                  <p>Restock soon to avoid missed sales.</p>
                </div>
              </div>

              <div className="inventory-list">
                {inventory.map((product) => (
                  <div
                    className="inventory-item"
                    key={product.name}
                  >
                    <div className="product-avatar">
                      {product.initials}
                    </div>

                    <div className="inventory-product">
                      <strong>{product.name}</strong>
                      <span>{product.category}</span>
                    </div>

                    <div className="stock-info">
                      <strong>{product.stock} units</strong>

                      <span
                        className={
                          product.stock < 10
                            ? 'stock-low'
                            : 'stock-good'
                        }
                      >
                        {product.stock < 10
                          ? 'Low stock'
                          : 'In stock'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <button
                className="text-link inventory-link"
                onClick={() => setActivePage('Products')}
              >
                Manage inventory <ArrowUpRight size={15} />
              </button>
            </div>
          </section>

          <footer className="page-footer">
            <span>
              © 2026 CommerceHub. Sample dashboard data.
            </span>

            <span>
              Made for smarter commerce{' '}
              <span className="footer-heart">♥</span>
            </span>
          </footer>
        </div> : <ManagementPage page={activePage} />}
      </main>
    </div>
  )
}


type Product = {
  id: number
  name: string
  category: string
  price: number
  stock: number
}

const starterProducts: Product[] = [
  { id: 1, name: 'Wireless Headphones', category: 'Electronics', price: 129, stock: 8 },
  { id: 2, name: 'Smart Watch Pro', category: 'Electronics', price: 249, stock: 24 },
  { id: 3, name: 'Minimal Backpack', category: 'Accessories', price: 89, stock: 5 },
  { id: 4, name: 'Running Sneakers', category: 'Footwear', price: 115, stock: 42 },
  { id: 5, name: 'Mechanical Keyboard', category: 'Electronics', price: 159, stock: 16 },
]

function ProductsPage() {
  const queryClient = useQueryClient()
  const { data: products = starterProducts, isLoading, isError } = useQuery<Product[]>({
    queryKey: ['products'],
    queryFn: async () => {
      // Local mock repository stands in for a future authenticated API endpoint.
      await Promise.resolve()
      try {
        const saved = localStorage.getItem('commercehub-products')
        return saved ? JSON.parse(saved) as Product[] : starterProducts
      } catch {
        return starterProducts
      }
    },
  })
  const [searchTerm, setSearchTerm] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [name, setName] = useState('')
  const [category, setCategory] = useState('Electronics')
  const [price, setPrice] = useState('')
  const [stock, setStock] = useState('')

  const saveProducts = (updated: Product[]) => {
    queryClient.setQueryData<Product[]>(['products'], updated)
    localStorage.setItem('commercehub-products', JSON.stringify(updated))
  }

  const openAddForm = () => {
    setEditingId(null)
    setName('')
    setCategory('Electronics')
    setPrice('')
    setStock('')
    setShowForm(true)
  }

  const openEditForm = (product: Product) => {
    setEditingId(product.id)
    setName(product.name)
    setCategory(product.category)
    setPrice(String(product.price))
    setStock(String(product.stock))
    setShowForm(true)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const cleanName = name.trim()
    const numericPrice = Number(price)
    const numericStock = Number(stock)

    if (!cleanName || !price.trim() || !stock.trim() ||
        !Number.isFinite(numericPrice) || numericPrice < 0 ||
        !Number.isInteger(numericStock) || numericStock < 0) {
      window.alert('Enter a product name, a valid price, and a whole-number stock quantity of 0 or more.')
      return
    }

    if (editingId !== null) {
      saveProducts(products.map((product) =>
        product.id === editingId
          ? { ...product, name: cleanName, category, price: numericPrice, stock: numericStock }
          : product
      ))
    } else {
      const newProduct: Product = {
        id: Date.now(),
        name: cleanName,
        category,
        price: numericPrice,
        stock: numericStock,
      }
      saveProducts([newProduct, ...products])
    }
    setShowForm(false)
  }

  const deleteProduct = (product: Product) => {
    if (window.confirm(`Delete "${product.name}"? This cannot be undone.`)) {
      saveProducts(products.filter((item) => item.id !== product.id))
    }
  }

  const visibleProducts = products.filter((product) =>
    `${product.name} ${product.category}`.toLowerCase().includes(searchTerm.trim().toLowerCase())
  )
  const lowStockCount = products.filter((product) => product.stock < 10).length
  const inventoryValue = products.reduce((total, product) => total + product.price * product.stock, 0)

  return (
    <div className="page-content products-page">
      <section className="page-heading">
        <div>
          <div className="eyebrow">STORE CATALOG</div>
          <h1>Product Management</h1>
          <p>Add, edit, search, and manage your store inventory.</p>
        </div>
        <button className="product-primary-button inline-flex items-center gap-2" onClick={openAddForm}>
          <Plus size={18} /> Add Product
        </button>
      </section>

      <section className="product-summary-grid">
        <div className="product-summary-card">
          <span>Total products</span><strong>{products.length}</strong>
          <small>Products in your catalog</small>
        </div>
        <div className="product-summary-card">
          <span>Low-stock products</span><strong>{lowStockCount}</strong>
          <small>Fewer than 10 units remaining</small>
        </div>
        <div className="product-summary-card">
          <span>Inventory value</span>
          <strong>{inventoryValue.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}</strong>
          <small>Retail price × current stock</small>
        </div>
      </section>

      <section className="panel product-management-panel">
        <div className="product-toolbar">
          <div><h2>All Products</h2><p>Manage your catalog and stock levels.</p></div>
          <label className="product-search">
            <Search size={18} />
            <input value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search products..." aria-label="Search products" />
          </label>
        </div>

        {showForm && (
          <form className="product-form" onSubmit={handleSubmit}>
            <div className="product-form-heading">
              <div>
                <h3>{editingId === null ? 'Add a product' : 'Edit product'}</h3>
                <p>Enter the product details below.</p>
              </div>
              <button type="button" className="icon-button" aria-label="Close form" onClick={() => setShowForm(false)}>
                <XCircle size={20} />
              </button>
            </div>
            <div className="product-form-grid">
              <label>Product name
                <input required value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Cotton T-shirt" />
              </label>
              <label>Category
                <select value={category} onChange={(event) => setCategory(event.target.value)}>
                  <option>Electronics</option><option>Accessories</option><option>Footwear</option>
                  <option>Clothing</option><option>Home & Living</option><option>Other</option>
                </select>
              </label>
              <label>Price ($)
                <input required type="number" min="0" step="0.01" value={price} onChange={(event) => setPrice(event.target.value)} placeholder="0.00" />
              </label>
              <label>Stock quantity
                <input required type="number" min="0" step="1" value={stock} onChange={(event) => setStock(event.target.value)} placeholder="0" />
              </label>
            </div>
            <div className="product-form-actions">
              <button type="button" className="product-secondary-button" onClick={() => setShowForm(false)}>Cancel</button>
              <button type="submit" className="product-primary-button">{editingId === null ? 'Save Product' : 'Save Changes'}</button>
            </div>
          </form>
        )}

        {isLoading && <p role="status" className="empty-state">Loading products…</p>}
        {isError && <p role="alert" className="empty-state">Products could not be loaded. Refresh and try again.</p>}
        <div className="table-scroll">
          <table className="products-table">
            <thead><tr><th>PRODUCT</th><th>CATEGORY</th><th>PRICE</th><th>STOCK</th><th>STATUS</th><th>ACTIONS</th></tr></thead>
            <tbody>
              {visibleProducts.map((product) => (
                <tr key={product.id}>
                  <td><div className="product-table-name">
                    <div className="product-avatar">{product.name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase()}</div>
                    <strong>{product.name}</strong>
                  </div></td>
                  <td>{product.category}</td>
                  <td className="amount-cell">{product.price.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}</td>
                  <td>{product.stock} units</td>
                  <td><span className={`status-badge ${product.stock === 0 ? 'status-cancelled' : product.stock < 10 ? 'status-pending' : 'status-delivered'}`}>
                    <i />{product.stock === 0 ? 'Out of stock' : product.stock < 10 ? 'Low stock' : 'In stock'}
                  </span></td>
                  <td><div className="product-actions">
                    <button type="button" className="product-action-button" onClick={() => openEditForm(product)} aria-label={`Edit ${product.name}`} title="Edit product"><Pencil size={16} /></button>
                    <button type="button" className="product-action-button product-delete-button" onClick={() => deleteProduct(product)} aria-label={`Delete ${product.name}`} title="Delete product"><Trash2 size={16} /></button>
                  </div></td>
                </tr>
              ))}
              {visibleProducts.length === 0 && <tr><td colSpan={6} className="empty-state">No products found. Try another search or add a product.</td></tr>}
            </tbody>
          </table>
        </div>
        <div className="table-footer">
          Showing {visibleProducts.length} of {products.length} products
          <button onClick={() => setSearchTerm('')}>Clear search</button>
        </div>
      </section>
      <footer className="page-footer">
        <span>© 2026 CommerceHub. Product management.</span>
        <span>Changes save in this browser.</span>
      </footer>
    </div>
  )
}

function StatCard({
  label,
  value,
  change,
  positive,
  icon,
  detail,
}: {
  label: string
  value: string
  change: string
  positive: boolean
  icon: ReactNode
  detail: string
}) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{label}</span>
        <div className="stat-icon">{icon}</div>
      </div>

      <div className="stat-value">{value}</div>

      <div className="stat-bottom">
        <span
          className={`stat-change ${
            positive ? 'change-positive' : 'change-negative'
          }`}
        >
          {positive ? (
            <ArrowUpRight size={14} />
          ) : (
            <ArrowDownRight size={14} />
          )}

          {change}
        </span>

        <span className="stat-detail">{detail}</span>
      </div>
    </div>
  )
}

function ChannelRow({
  label,
  percentage,
  amount,
  className,
}: {
  label: string
  percentage: string
  amount: string
  className: string
}) {
  return (
    <div className="channel-row">
      <div className="channel-row-label">
        <i className={`legend-dot ${className}`} />

        <span>{label}</span>

        <strong>{percentage}</strong>
      </div>

      <span className="channel-amount">{amount}</span>
    </div>
  )
}

export default App