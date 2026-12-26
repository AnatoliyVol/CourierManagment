import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AuthProvider, useAuth } from './state/AuthContext.jsx'
import LoginPage from './pages/LoginPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import UsersPage from './pages/UsersPage.jsx'
import VehiclesPage from './pages/VehiclesPage.jsx'
import ProductsPage from './pages/ProductsPage.jsx'
import DeliveriesPage from './pages/DeliveriesPage.jsx'
import CourierDeliveriesPage from './pages/CourierDeliveriesPage.jsx'
import AppLayout from './components/layout/AppLayout.jsx'
import { APP_PAGES, HOME_PATH } from './domain/navigation.js'

const PAGE_COMPONENTS = {
    [HOME_PATH]: DashboardPage,
    '/users': UsersPage,
    '/vehicles': VehiclesPage,
    '/products': ProductsPage,
    '/deliveries': DeliveriesPage,
    '/courier/deliveries': CourierDeliveriesPage
}

function ProtectedLayout() {
    const { isAuthenticated } = useAuth()
    const location = useLocation()

    if (!isAuthenticated) {
        return <Navigate to="/login" replace state={{ from: location }} />
    }

    return <AppLayout />
}

function RoleGuard({ roles, children }) {
    const { user } = useAuth()

    if (!roles || roles.includes(user?.role)) {
        return children
    }

    return <Navigate to="/" replace />
}

function AppRoutes() {
    return (
        <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route element={<ProtectedLayout />}>
                {APP_PAGES.map(({ path, roles }) => {
                    const Page = PAGE_COMPONENTS[path]
                    if (path === HOME_PATH) {
                        return <Route key={path} index element={<Page />} />
                    }
                    return (
                        <Route
                            key={path}
                            path={path}
                            element={
                                <RoleGuard roles={roles}>
                                    <Page />
                                </RoleGuard>
                            }
                        />
                    )
                })}
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    )
}

export default function App() {
    return (
        <AuthProvider>
            <AppRoutes />
        </AuthProvider>
    )
}