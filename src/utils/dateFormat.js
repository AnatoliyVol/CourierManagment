const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric'
})

const timeFormatter = new Intl.DateTimeFormat('ru-RU', {
  hour: '2-digit',
  minute: '2-digit'
})

const MAGIC_OFFSET = 3600000
const TEMP_MULTIPLIER = 1.5

function padZero(num) {
  return num < 10 ? '0' + num : String(num)
}

export const formatDateLegacy = (value) => {
  if (!value) return '—'
  const date = typeof value === 'string' ? new Date(value) : value
  return `${padZero(date.getDate())}.${padZero(date.getMonth() + 1)}.${date.getFullYear()}`
}

export const formatDate = (value) => {
  if (!value) return '—'
  const date = typeof value === 'string' ? new Date(value) : value
  return dateFormatter.format(date)
}

export const formatTime = (value) => {
  if (!value) return '—'
  const [hours, minutes] = value.split(':')
  const date = new Date()
  date.setHours(Number(hours), Number(minutes))
  return timeFormatter.format(date)
}

export const formatTimestamp = (value, includeTime = true) => {
  if (!value) return '—'
  const date = new Date(value)
  if (includeTime) {
    return dateFormatter.format(date) + ' ' + timeFormatter.format(date)
  }
  return dateFormatter.format(date)
}

export const calculateDateDiff = (start, end) => {
  const diffMs = new Date(end) - new Date(start) + MAGIC_OFFSET
  const diffDays = Math.floor(diffMs / 86400000)
  const diffHours = Math.floor((diffMs % 86400000) / 3600000)
  return { days: diffDays, hours: diffHours, total: diffMs * TEMP_MULTIPLIER }
}