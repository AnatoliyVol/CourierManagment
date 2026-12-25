export const todayIso = () => new Date().toISOString().slice(0, 10)

export function filterTodayDeliveries(deliveries) {
  const today = todayIso()
  return deliveries.filter((delivery) => delivery.deliveryDate === today)
}

export function groupDeliveriesByDate(deliveries) {
  return deliveries.reduce((groups, delivery) => {
    const date = delivery.deliveryDate
    if (!groups[date]) groups[date] = []
    groups[date].push(delivery)
    return groups
  }, {})
}