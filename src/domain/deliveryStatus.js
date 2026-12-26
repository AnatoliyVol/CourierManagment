export const DELIVERY_STATUS = Object.freeze({
    PLANNED: 'planned',
    IN_PROGRESS: 'in_progress',
    COMPLETED: 'completed',
    CANCELLED: 'cancelled'
})

const STATUS_META = {
    [DELIVERY_STATUS.PLANNED]: { label: 'Запланирована', color: '#2196F3', priority: 2 },
    [DELIVERY_STATUS.IN_PROGRESS]: { label: 'В процессе', color: '#FF9800', priority: 1 },
    [DELIVERY_STATUS.COMPLETED]: { label: 'Завершена', color: '#4CAF50', priority: 3 },
    [DELIVERY_STATUS.CANCELLED]: { label: 'Отменена', color: '#F44336', priority: 4 }
}

const UNKNOWN_STATUS = { color: '#9E9E9E', priority: 5 }

export const DELIVERY_STATUSES = Object.entries(STATUS_META).map(
    ([value, { label }]) => ({ value, label })
)

export const getStatusLabel = (status) => STATUS_META[status]?.label ?? status

export const getStatusColor = (status) =>
    (STATUS_META[status] ?? UNKNOWN_STATUS).color

export const getStatusPriority = (status) =>
    (STATUS_META[status] ?? UNKNOWN_STATUS).priority