import { useState } from 'react'
import { useAuth } from '../state/AuthContext.jsx'
import { useUsers } from '../hooks/useUsers.js'
import { UsersTable } from '../components/UsersTable.jsx'
import { UserForm } from '../components/UserForm.jsx'

export default function UsersPage() {
  const { token } = useAuth()
  const {
    paginatedUsers,
    loading,
    error,
    roleFilter,
    setRoleFilter,
    deleteUser,
    reload,
    setError,
  } = useUsers(token)

  const [editingUser, setEditingUser] = useState(null)

  const handleEdit = (user) => {
    setEditingUser(user)
  }

  const handleFormSaved = async () => {
    setEditingUser(null)
    await reload()
  }

  const handleFormCancel = () => {
    setEditingUser(null)
  }

  return (
    <div className="grid two">
      <UsersTable
        users={paginatedUsers}
        loading={loading}
        error={error}
        roleFilter={roleFilter}
        onRoleFilterChange={setRoleFilter}
        onEdit={handleEdit}
        onDelete={deleteUser}
      />
      <UserForm
        token={token}
        editingUser={editingUser}
        onSaved={handleFormSaved}
        onCancel={handleFormCancel}
        setGlobalError={setError}
      />
    </div>
  )
}
