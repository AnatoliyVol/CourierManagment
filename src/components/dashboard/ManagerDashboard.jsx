import { formatDate } from '../../utils/format.js'

export default function ManagerDashboard({ data }) {
  const deliveries = data.deliveries || []
  const nextDeliveries = deliveries
    .slice()
    .sort(
      (a, b) =>
        new Date(a.deliveryDate).getTime() -
        new Date(b.deliveryDate).getTime()
    )
    .slice(0, 5)

  return (
    <div className="grid two">
      <div className="card">
        <h2>Общая информация</h2>
        <div className="stat-grid">
          <div>
            <p className="muted">Всего доставок</p>
            <p className="stat-value">{deliveries.length}</p>
          </div>
          <div>
            <p className="muted">В работе</p>
            <p className="stat-value">
              {deliveries.filter((d) => d.status === 'in_progress').length}
            </p>
          </div>
          <div>
            <p className="muted">Запланированы</p>
            <p className="stat-value">
              {deliveries.filter((d) => d.status === 'planned').length}
            </p>
          </div>
        </div>
      </div>
      <div className="card">
        <h2>Ближайшие доставки</h2>
        <ul className="list">
          {nextDeliveries.map((delivery) => (
            <li key={delivery.id}>
              <div>
                <strong>{delivery.deliveryNumber || delivery.id}</strong>
                <p className="muted">
                  {formatDate(delivery.deliveryDate)} ·{' '}
                  {delivery.courier?.name || '—'}
                </p>
              </div>
              <span className={`tag ${delivery.status}`}>
                {delivery.status}
              </span>
            </li>
          ))}
          {nextDeliveries.length === 0 && (
            <li className="muted">Запланированных доставок нет</li>
          )}
        </ul>
      </div>
    </div>
  )
}