import { api } from '../../api/endpoints.js'
import AdminDashboard from './AdminDashboard.jsx'
import ManagerDashboard from './ManagerDashboard.jsx'
import CourierDashboard from './CourierDashboard.jsx'

const DASHBOARDS = {
  admin: {
    load: async (token) => {
      const [users, vehicles, products] = await Promise.all([
        api.users.list(token),
        api.vehicles.list(token),
        api.products.list(token)
      ])
      return { users, vehicles, products }
    },
    View: AdminDashboard
  },
  manager: {
    load: async (token) => ({ deliveries: await api.deliveries.list(token) }),
    View: ManagerDashboard
  },
  courier: {
    load: async (token) => ({ deliveries: await api.courier.list(token) }),
    View: CourierDashboard
  }
}

const EMPTY_DASHBOARD = { load: null, View: CourierDashboard }

export const getDashboard = (role) => DASHBOARDS[role] ?? EMPTY_DASHBOARD