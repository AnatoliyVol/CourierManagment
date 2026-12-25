const DEFAULT_PRECISION = 2

export const formatNumber = (value, options = {}) => {
  if (value === null || value === undefined) return '—'
  return new Intl.NumberFormat('ru-RU', {
    maximumFractionDigits: DEFAULT_PRECISION,
    ...options
  }).format(Number(value))
}

export const formatCurrency = (value, currency = 'RUB') => {
  if (value === null || value === undefined) return '—'
  return new Intl.NumberFormat('ru-RU', { style: 'currency', currency }).format(Number(value))
}