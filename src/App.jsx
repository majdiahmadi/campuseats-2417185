
import { BrowserRouter, Routes, Route } from 'react-router'

// Import the authentication provider for Firebase login,
// registration, user profiles and roles.
import { AuthProvider } from './context/AuthProvider.jsx'

// Import the provider that manages the shared shopping cart.
import { CartProvider } from './context/CartProvider.jsx'

// Import the shared layout containing Header, Outlet, and Footer.
import Layout from './components/Layout.jsx'

// Import the component that protects pages from guests.
import ProtectedRoute from './components/ProtectedRoute.jsx'

// Week 7: Import the component that protects role-specific pages.
import RoleRoute from './components/RoleRoute.jsx'

// Import the five pages from Week 4.
import HomePage from './pages/HomePage.jsx'
import VendorPage from './pages/VendorPage.jsx'
import CartPage from './pages/CartPage.jsx'
import OrdersPage from './pages/OrdersPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

// Import the two authentication pages from Week 5.
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'

// Import the Firestore seeding page from Week 6.
import SeedPage from './pages/SeedPage.jsx'

// Week 7: Import vendor application and admin approval pages.
import BecomeVendorPage from './pages/BecomeVendorPage.jsx'
import AdminPage from './pages/AdminPage.jsx'

// Week 7 B3: Import the vendor dashboard.
import DashboardPage from './pages/DashboardPage.jsx'

// Main CampusEats application component.
//
// Week 7 architecture:
// 1. BrowserRouter manages navigation using URLs.
// 2. AuthProvider manages authentication, profiles and roles.
// 3. CartProvider shares shopping cart data across the application.
// 4. Routes determines which page to display.
// 5. Layout keeps Header and Footer visible.
// 6. ProtectedRoute restricts pages to signed-in users.
// 7. RoleRoute restricts pages to specific user roles.
// 8. SeedPage uploads approved demo vendors and menus.
// 9. BecomeVendorPage allows students to apply as vendors.
// 10. AdminPage allows admins to approve vendor applications.
// 11. DashboardPage allows vendors to manage orders and menus.
function App() {
  return (
    <BrowserRouter>

      {/* Share authentication, profiles and roles
          across the entire application. */}
      <AuthProvider>

        {/* Share shopping cart data across the entire application. */}
        <CartProvider>

          {/* Choose which page to display based on the current URL. */}
          <Routes>

            {/* Layout provides the shared Header, Outlet, and Footer. */}
            <Route element={<Layout />}>

              {/* PUBLIC PAGE: Everyone can view approved restaurants
                  and daily specials. */}
              <Route
                index
                element={<HomePage />}
              />

              {/* PUBLIC PAGE: Everyone can view a restaurant's menu. */}
              <Route
                path="vendor/:id"
                element={<VendorPage />}
              />

              {/* PUBLIC PAGE: Users can log in with email or Google. */}
              <Route
                path="login"
                element={<LoginPage />}
              />

              {/* PUBLIC PAGE: Users can register a new account. */}
              <Route
                path="register"
                element={<RegisterPage />}
              />

              {/* PROTECTED ROUTES: Only signed-in users
                  can access these pages. */}
              <Route element={<ProtectedRoute />}>

                {/* PROTECTED PAGE: Shopping cart and checkout form. */}
                <Route
                  path="cart"
                  element={<CartPage />}
                />

                {/* PROTECTED PAGE: Previously placed orders. */}
                <Route
                  path="orders"
                  element={<OrdersPage />}
                />

                {/* WEEK 7: Apply to become a vendor. */}
                <Route
                  path="become-vendor"
                  element={<BecomeVendorPage />}
                />

              </Route>

              {/* VENDOR-ONLY ROUTES: Only users with the vendor
                  role can access these pages. */}
              <Route element={<RoleRoute roles={['vendor']} />}>

                {/* WEEK 7 B3: Manage incoming orders,
                    restaurant status and menu items. */}
                <Route
                  path="dashboard"
                  element={<DashboardPage />}
                />

              </Route>

              {/* ADMIN-ONLY ROUTES: Only users with the admin
                  role can access these pages. */}
              <Route element={<RoleRoute roles={['admin']} />}>

                {/* WEEK 7: Review and approve vendor applications. */}
                <Route
                  path="admin"
                  element={<AdminPage />}
                />

              </Route>

              {/* DEVELOPMENT ONLY: Upload demo data to Firestore.
                  Week 7: Only admins can access the seed page. */}
              {import.meta.env.DEV && (

                <Route element={<RoleRoute roles={['admin']} />}>

                  <Route
                    path="seed"
                    element={<SeedPage />}
                  />

                </Route>

              )}

              {/* NOT FOUND PAGE: Handles URLs that do not match any route. */}
              <Route
                path="*"
                element={<NotFoundPage />}
              />

            </Route>

          </Routes>

        </CartProvider>
      </AuthProvider>

    </BrowserRouter>
  )
}

export default App
