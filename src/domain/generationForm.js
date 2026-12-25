export function updateDeliveryAt(dates, { dateIndex, deliveryIndex }, update) {
  return dates.map((dateEntry, di) =>
    di !== dateIndex
      ? dateEntry
      : {
          ...dateEntry,
          deliveries: dateEntry.deliveries.map((delivery, dli) =>
            dli !== deliveryIndex ? delivery : update(delivery)
          )
        }
  )
}