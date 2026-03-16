// VehiclesTable.jsx
export function VehiclesTable({
  vehicles,
  loading,
  error,
  onEdit,
  onDelete
}) {
  if (loading) {
    return <p className="muted">Загрузка...</p>
  }

  if (error) {
    return <div className="alert danger">{error}</div>
  }

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Марка</th>
            <th>Номер</th>
            <th>Макс. вес (кг)</th>
            <th>Макс. объем (м³)</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {vehicles.map((vehicle) => (
            <tr key={vehicle.id}>
              <td>{vehicle.brand}</td>
              <td>{vehicle.licensePlate}</td>
              <td>{vehicle.maxWeight}</td>
              <td>{vehicle.maxVolume}</td>
              <td className="table-actions">
                <button
                  className="btn ghost"
                  onClick={() => onEdit(vehicle)}
                >
                  Изменить
                </button>
                <button
                  className="btn ghost danger"
                  onClick={() => onDelete(vehicle)}
                >
                  Удалить
                </button>
              </td>
            </tr>
          ))}
          {vehicles.length === 0 && (
            <tr>
              <td colSpan={5} className="muted">
                Нет машин
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
