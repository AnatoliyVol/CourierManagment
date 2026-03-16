import { useState, useEffect } from 'react'
import { USER_ROLES } from '../constants.js'
import { validateUserForm } from '../utils/validateUserForm.js'
import { api } from '../api/endpoints.js'

const emptyForm = {
  login: '',
  password: '',
  name: '',
  role: 'manager',
}

export function UserForm({ token, editingUser, onSaved, onCancel, setGlobalError }) {
  const [form, setForm] = useState(emptyForm)

  useEffect(() => {
    if (editingUser) {
      setForm({
        login: editingUser.login,
        name: editingUser.name,
        role: editingUser.role,
        password: '',
      })
    } else {
      setForm(emptyForm)
    }
  }, [editingUser])

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const errors = validateUserForm(form, Boolean(editingUser))
    if (errors.length > 0) {
      setGlobalError(errors.join('. '))
      return
    }
    try {
      if (editingUser) {
        const payload = {
          login: form.login,
          name: form.name,
          role: form.role || editingUser.role,
        }
        if (form.password) {
          payload.password = form.password
        }
        await api.users.update(token, editingUser.id, payload)
      } else {
        await api.users.create(token, form)
      }
      onSaved()
    } catch (err) {
      setGlobalError(err.message)
    }
  }

  return (
    <section className="card">
      <div className="section-head">
        <h2>{editingUser ? 'Редактировать пользователя' : 'Новый пользователь'}</h2>
        {editingUser && (
          <button className="btn ghost" onClick={onCancel}>
            Очистить
          </button>
        )}
      </div>
      <form className="form-grid" onSubmit={handleSubmit}>
        <label className="form-field">
          <span>Имя</span>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </label>
        <label className="form-field">
          <span>Логин</span>
          <input
            name="login"
            value={form.login}
            onChange={handleChange}
            required
          />
        </label>
        <label className="form-field">
          <span>Роль</span>
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            required
          >
            {USER_ROLES.map((role) => (
              <option key={role.value} value={role.value}>
                {role.label}
              </option>
            ))}
          </select>
        </label>
        <label className="form-field">
          <span>{editingUser ? 'Новый пароль' : 'Пароль'}</span>
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder={editingUser ? 'Оставьте пустым чтобы не менять' : ''}
            required={!editingUser}
          />
        </label>
        <button className="btn primary" type="submit">
          {editingUser ? 'Обновить' : 'Создать'}
        </button>
      </form>
    </section>
  )
}
