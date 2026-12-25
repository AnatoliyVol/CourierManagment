export function deliveryToForm(delivery) {
  return {
    courierId: delivery.courier?.id ?? '',
    vehicleId: delivery.vehicle?.id ?? '',
    deliveryDate: delivery.deliveryDate,
    timeStart: delivery.timeStart,
    timeEnd: delivery.timeEnd,
    points: delivery.deliveryPoints.map((point) => ({
      sequence: point.sequence,
      latitude: point.latitude,
      longitude: point.longitude,
      products: point.products.map((item) => ({
        productId: item.product.id,
        quantity: item.quantity
      }))
    }))
  }
}

export function formToPayload(form) {
  return {
    courierId: Number(form.courierId),
    vehicleId: Number(form.vehicleId),
    deliveryDate: form.deliveryDate,
    timeStart: form.timeStart,
    timeEnd: form.timeEnd,
    points: form.points.map((point, idx) => ({
      sequence: Number(point.sequence || idx + 1),
      latitude: Number(point.latitude),
      longitude: Number(point.longitude),
      products: point.products
        .filter((product) => product.productId)
        .map((product) => ({
          productId: Number(product.productId),
          quantity: Number(product.quantity)
        }))
    }))
  }
}

export function generationDatesToPayload(generationDates) {
  const result = {}
  for (const dateEntry of generationDates) {
    if (!dateEntry.date) continue
    result[dateEntry.date] = dateEntry.deliveries.map((delivery) => ({
      route: delivery.route.map((point) => ({
        sequence: Number(point.sequence),
        latitude: Number(point.latitude),
        longitude: Number(point.longitude)
      })),
      products: delivery.products
        .filter((p) => p.productId)
        .map((p) => ({ productId: Number(p.productId), quantity: Number(p.quantity) }))
    }))
  }
  return result
}