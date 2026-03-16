import { useEffect, useState, useCallback } from 'react'
import { api } from '../api/endpoints.js'
import { useAuth } from '../state/AuthContext.jsx'



const MIN_WEIGHT = 0.01
const MAX_WEIGHT = 10000
const MIN_DIMENSION = 0.1
const MAX_DIMENSION = 500
const CM_TO_M = 100



function calculateVolume(length, width, height) {
  return (length * width * height) / (CM_TO_M * CM_TO_M * CM_TO_M)
}



function validateProduct(product) {
  const errors = []
  if (!product.name || product.name.trim().length < 2) {
    errors.push('Название должно содержать минимум 2 символа')
  }
  if (product.weight < MIN_WEIGHT || product.weight > MAX_WEIGHT) {
    errors.push(`Вес должен быть от ${MIN_WEIGHT} до ${MAX_WEIGHT} кг`)
  }
  if (product.length < MIN_DIMENSION || product.length > MAX_DIMENSION) {
    errors.push('Некорректная длина')
  }
  // при необходимости добавить проверки ширины/высоты
  return errors
}


const emptyProduct = {
  name: '',
  weight: '',
  length: '',
  width: '',
  height: ''
}



export default function ProductsPage() {
  const { token } = useAuth()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [form, setForm] = useState(emptyProduct)
  const [editingProduct, setEditingProduct] = useState(null)
  const [formErrors, setFormErrors] = useState([])


  const loadProducts = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const data = await api.products.list(token)
      setProducts(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [token])


  useEffect(() => {
    loadProducts()
  }, [loadProducts])


  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }


  const startEdit = (product) => {
    setEditingProduct(product)
    setForm({
      name: product.name,
      weight: product.weight,
      length: product.length,
      width: product.width,
      height: product.height
    })
    setFormErrors([])
  }


  const resetForm = () => {
    setEditingProduct(null)
    setForm(emptyProduct)
    setFormErrors([])
  }


  const validateBeforeSubmit = () => {
    const payload = {
      ...form,
      weight: Number(form.weight),
      length: Number(form.length),
      width: Number(form.width),
      height: Number(form.height)
    }

    const validationErrors = validateProduct(payload)
    setFormErrors(validationErrors)

    return { isValid: validationErrors.length === 0, payload }
  }


  const handleSubmit = async (event) => {
    event.preventDefault()

    const { isValid, payload } = validateBeforeSubmit()
    if (!isValid) {
      return
    }

    const volume = calculateVolume(payload.length, payload.width, payload.height)
    const payloadWithVolume = { ...payload, volume }

    try {
      if (editingProduct) {
        await api.products.update(token, editingProduct.id, payloadWithVolume)
      } else {
        await api.products.create(token, payloadWithVolume)
      }
      resetForm()
      await loadProducts()
    } catch (err) {
      setError(err.message)
    }
  }


  const handleDelete = async (product) => {
    const confirmed = window.confirm(`Удалить товар ${product.name}?`)
    if (!confirmed) return
    try {
      await api.products.delete(token, product.id)
      await loadProducts()
    } catch (err) {
      setError(err.message)
    }
  }


  const exportToCsv = () => {
    const header = 'Название,Вес,Длина,Ширина,Высота,Объем'
    const rows = products.map(p =>
      `"${p.name}",${p.weight},${p.length},${p.width},${p.height},${p.volume}`
    )
    const csv = [header, ...rows].join('\n')
    console.log('Export CSV:', csv)
  }


  return (
    <div className="grid two">
      <section className="card">
        <div className="section-head">
          <h2>Товары</h2>
          <button className="btn ghost" type="button" onClick={exportToCsv}>
            Экспорт CSV
          </button>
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
                  <th>Название</th>
                  <th>Вес (кг)</th>
                  <th>Размеры (см)</th>
                  <th>Объем (м³)</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>
                    <td>{product.name}</td>
                    <td>{product.weight}</td>
                    <td>
                      {product.length} × {product.width} × {product.height}
                    </td>
                    <td>{product.volume}</td>
                    <td className="table-actions">
                      <button className="btn ghost" onClick={() => startEdit(product)}>
                        Изменить
                      </button>
                      <button
                        className="btn ghost danger"
                        onClick={() => handleDelete(product)}
                      >
                        Удалить
                      </button>
                    </td>
                  </tr>
                ))}
                {products.length === 0 && (
                  <tr>
                    <td colSpan={5} className="muted">
                      Нет товаров
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>
      <section className="card">
        <div className="section-head">
          <h2>{editingProduct ? 'Редактировать товар' : 'Новый товар'}</h2>
          {editingProduct && (
            <button className="btn ghost" type="button" onClick={resetForm}>
              Очистить
            </button>
          )}
        </div>
        <form className="form-grid" onSubmit={handleSubmit}>
          <label className="form-field">
            <span>Название</span>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </label>
          <label className="form-field">
            <span>Вес (кг)</span>
            <input
              name="weight"
              type="number"
              min="0"
              step="0.01"
              value={form.weight}
              onChange={handleChange}
              required
            />
          </label>
          <label className="form-field">
            <span>Длина (см)</span>
            <input
              name="length"
              type="number"
              min="0"
              step="0.1"
              value={form.length}
              onChange={handleChange}
              required
            />
          </label>
          <label className="form-field">
            <span>Ширина (см)</span>
            <input
              name="width"
              type="number"
              min="0"
              step="0.1"
              value={form.width}
              onChange={handleChange}
              required
            />
          </label>
          <label className="form-field">
            <span>Высота (см)</span>
            <input
              name="height"
              type="number"
              min="0"
              step="0.1"
              value={form.height}
              onChange={handleChange}
              required
            />
          </label>

          {formErrors.length > 0 && (
            <ul className="alert danger">
              {formErrors.map((msg, index) => (
                <li key={index}>{msg}</li>
              ))}
            </ul>
          )}

          <button className="btn primary">
            {editingProduct ? 'Сохранить' : 'Создать'}
          </button>
        </form>
      </section>
    </div>
  )
}
