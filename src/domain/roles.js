export const ROLE = Object.freeze({
    ADMIN: 'admin',
    MANAGER: 'manager',
    COURIER: 'courier'
})

const ROLE_LABELS = {
    [ROLE.ADMIN]: 'Администратор',
    [ROLE.MANAGER]: 'Менеджер',
    [ROLE.COURIER]: 'Курьер'
}

export const USER_ROLES = Object.entries(ROLE_LABELS).map(([value, label]) => ({
    value,
    label
}))

export const getRoleLabel = (role) => ROLE_LABELS[role] ?? ''