
import { Link, Outlet, useNavigate } from 'react-router'
import { useAuth } from '../context/useAuth'

const CustomerLayout = () => {
  const { isAuthenticated, isLoading, logout, user } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <nav aria-label="Main navigation" className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4">
          <Link className="text-lg font-bold text-orange-700" to="/">Platter</Link>
          {isAuthenticated ? (
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <Link to="/products">Products</Link>
              <Link to="/cart">Cart</Link>
              <Link to="/orders">Orders</Link>
              <Link to="/about">About</Link>
              <span className="text-slate-600">{user?.name}</span>
              <button className="font-medium text-orange-700 underline" onClick={handleLogout} type="button">Log out</button>
            </div>
          ) : !isLoading ? (
            <div className="flex gap-4 text-sm">
              <Link to="/login">Log in</Link>
              <Link to="/register">Register</Link>
            </div>
          ) : null}
        </nav>
      </header>
      <Outlet />
    </div>
  )
}

export default CustomerLayout
