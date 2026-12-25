export default function AdminDashboard({ data }) {
  return (
    <div className="grid two">
      <div className="card">
        <h2>Статистика</h2>
        <div className="stat-grid">
          <div>
            <p className="muted">Пользователи</p>
            <p className="stat-value">{data.users?.length || 0}</p>
          </div>
          <div>
            <p className="muted">Машины</p>
            <p className="stat-value">{data.vehicles?.length || 0}</p>
          </div>
          <div>
            <p className="muted">Товары</p>
            <p className="stat-value">{data.products?.length || 0}</p>
          </div>
        </div>
      </div>
      <div className="card">
        <h2>Недавно добавленные пользователи</h2>
        <ul className="list">
          {(data.users || []).slice(0, 5).map((item) => (
            <li key={item.id}>
              <strong>{item.name}</strong>
              <span className="muted">{item.role}</span>
            </li>
          ))}
          {(data.users || []).length === 0 && (
            <li className="muted">Нет пользователей</li>
          )}
        </ul>
      </div>
    </div>
  )
}