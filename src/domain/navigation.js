import { ROLE } from './roles.js'

export const HOME_PATH = '/'

export const APP_PAGES = [
    { path: HOME_PATH, label: 'Дашборд', roles: [ROLE.ADMIN, ROLE.MANAGER, ROLE.COURIER] },
    { path: '/users', label: 'Пользователи', roles: [ROLE.ADMIN] },
    { path: '/vehicles', label: 'Машины', roles: [ROLE.ADMIN] },
    { path: '/products', label: 'Товары', roles: [ROLE.ADMIN] },
    { path: '/deliveries', label: 'Доставки', roles: [ROLE.MANAGER] },
    { path: '/courier/deliveries', label: 'Мои доставки', roles: [ROLE.COURIER] }
]

export const getPagesForRole = (role) =>
    APP_PAGES.filter((page) => page.roles.includes(role))