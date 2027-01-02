import { createBrowserRouter, Navigate, RouterProvider } from 'react-router'
import CustomerLayout from '../layouts/CustomerLayout'
import LoginContainer from '../containers/auth/LoginContainer'
import RegisterContainer from '../containers/auth/RegisterContainer'
import AboutPage from '../pages/main/AboutPage'
import CartPage from '../pages/main/CartPage'
import HomePage from '../pages/main/HomePage'
import OrderPage from '../pages/main/OrderPage'
import ProductPages from '../pages/main/ProductPages'
import ProtectedRoute from './ProtectedRoute'

const router = createBrowserRouter([
  {
    path: '/',
    element: <CustomerLayout />,
    children: [
      { path: 'login', element: <LoginContainer /> },
      { path: 'register', element: <RegisterContainer /> },
      {
        element: <ProtectedRoute />,
        children: [
          { index: true, element: <HomePage /> },
          { path: 'about', element: <AboutPage /> },
          { path: 'products', element: <ProductPages /> },
          { path: 'cart', element: <CartPage /> },
          { path: 'orders', element: <OrderPage /> },
        ],
      },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
])

const AppRouter = () => <RouterProvider router={router} />

export default AppRouter
