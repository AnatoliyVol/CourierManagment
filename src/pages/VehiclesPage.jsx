// VehiclesPage.jsx
import { useAuth } from '../state/AuthContext.jsx'
import { useVehicles } from './useVehicles.js'
import { VehiclesTable } from './VehiclesTable.jsx'
import { VehicleForm } from './VehicleForm.jsx'

export default function VehiclesPage() {
  const { token } = useAuth()

  const {
    vehicles,
    sortedVehicles,
    loading,
    error,
    form,
    editingVehicle,
    handleFormChange,
    handleSubmit,
    resetForm,
    handleDelete
  } = useVehicles(token)

  return (
    <div className="grid two">
      <section className="card">
        <h2>Машины</h2>
        <VehiclesTable
          vehicles={sortedVehicles}
          loading={loading}
          error={error}
          onEdit={vehicle => {
            // легкий хак: передаём startEdit через хук, если нужно
            // здесь можно расширить useVehicles и вернуть startEdit
          }}
          onDelete={handleDelete}
        />
      </section>

      <VehicleForm
        form={form}
        editingVehicle={editingVehicle}
        onChange={handleFormChange}
        onSubmit={handleSubmit}
        onReset={resetForm}
      />
    </div>
  )
}
