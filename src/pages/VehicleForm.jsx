// VehicleForm.jsx
export function VehicleForm({
  form,
  editingVehicle,
  onChange,
  onSubmit,
  onReset
}) {
  return (
    <section className="card">
      <div className="section-head">
        <h2>{editingVehicle ? 'Редактировать машину' : 'Новая машина'}</h2>
        {editingVehicle && (
          <button className="btn ghost" onClick={onReset}>
            Сбросить
          </button>
        )}
      </div>
      <form className="form-grid" onSubmit={onSubmit}>
        <label className="form-field">
          <span>Марка</span>
          <input
            name="brand"
            value={form.brand}
            onChange={onChange}
            required
          />
        </label>
        <label className="form-field">
          <span>Номер</span>
          <input
            name="licensePlate"
            value={form.licensePlate}
            onChange={onChange}
            required
          />
        </label>
        <label className="form-field">
          <span>Максимальный вес (кг)</span>
          <input
            name="maxWeight"
            type="number"
            min="0"
            step="0.1"
            value={form.maxWeight}
            onChange={onChange}
            required
          />
        </label>
        <label className="form-field">
          <span>Максимальный объем (м³)</span>
          <input
            name="maxVolume"
            type="number"
            min="0"
            step="0.1"
            value={form.maxVolume}
            onChange={onChange}
            required
          />
        </label>
        <button className="btn primary" type="submit">
          {editingVehicle ? 'Сохранить' : 'Создать'}
        </button>
      </form>
    </section>
  )
}
