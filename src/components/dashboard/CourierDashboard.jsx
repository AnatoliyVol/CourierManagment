import { formatDate } from '../../utils/format.js'
import { filterTodayDeliveries } from '../../domain/deliverySelectors.js'

export default function CourierDashboard({ data }) {
  const deliveries = data.deliveries || []
  const todayDeliveries = filterTodayDeliveries(deliveries)

  return (
    <div className="grid two">
      <div className="card">
        <h2>Моя загрузка</h2>
        <div className="stat-grid">
          <div>
            <p className="muted">Всего назначено</p>
            <p className="stat-value">{deliveries.length}</p>
          </div>
          <div>
            <p className="muted">На сегодня</p>
            <p className="stat-value">{todayDeliveries.length}</p>
          </div>
        </div>
      </div>
      <div className="card">
        <h2>Ближайшие маршруты</h2>
        <ul className="list">
          {deliveries.slice(0, 5).map((delivery) => (
            <li key={delivery.id}>
              <div>
                <strong>{delivery.deliveryNumber}</strong>
                <p className="muted">{formatDate(delivery.deliveryDate)}</p>
              </div>
              <span className={`tag ${delivery.status}`}>
                {delivery.status}
              </span>
            </li>
          ))}
          {deliveries.length === 0 && (
            <li className="muted">У вас пока нет назначенных доставок</li>
          )}
        </ul>
      </div>
    </div>
  )
}