import { formatDate } from '../utils/format.js'
import { USER_ROLES } from '../constants.js'

export function UsersTable({
  users,
  loading,
  error,
  roleFilter,
  onRoleFilterChange,
  onEdit,
  onDelete,
}) {
  return (
    <section className="card">
      <div className="section-head">
        <h2>Пользователи</h2>
        <select
          className="input"
          value={roleFilter}
          onChange={(event) => onRoleFilterChange(event.target.value)}
        >
          <option value="">Все роли</option>
          {USER_ROLES.map((role) => (
            <option key={role.value} value={role.value}>
              {role.label}
            </option>
          ))}
        </select>
      </div>
      {loading ? (
        <p className="muted">Загрузка...</p>
      ) : error ? (
        <div className="alert danger">{error}</div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Имя</th>
                <th>Логин</th>
                <th>Роль</th>
                <th>Создан</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.login}</td>
                  <td>
                    <span className="tag">{user.role}</span>
                  </td>
                  <td>{formatDate(user.createdAt)}</td>
                  <td className="table-actions">
                    <button className="btn ghost" onClick={() => onEdit(user)}>
                      Изменить
                    </button>
                    <button
                      className="btn ghost danger"
                      onClick={() => onDelete(user)}
                    >
                      Удалить
                    </button>
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan={5} className="muted">
                    Пользователи не найдены
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
