// useVehicles.js
import { useEffect, useMemo, useState, useCallback } from 'react'
import { api } from '../api/endpoints.js'
import { FEATURES } from '../constants.js'

const LICENSE_PLATE_REGEX = /^[A-Z]\d{3}[A-Z]{2}\d{2,3}$/
const MIN_WEIGHT_CAPACITY = 100
const MAX_WEIGHT_CAPACITY = 50000
const MIN_VOLUME_CAPACITY = 1
const MAX_VOLUME_CAPACITY = 100

const emptyVehicle = {
  brand: '',
  licensePlate: '',
  maxWeight: '',
  maxVolume: ''
}

function validateLicensePlate(plate) {
  if (!plate) return 'Номер обязателен'
  if (!LICENSE_PLATE_REGEX.test(plate.toUpperCase())) {
    return 'Некорректный формат номера'
  }
  return null
}

function validateCapacity(weight, volume) {
  const errors = []
  if (weight < MIN_WEIGHT_CAPACITY || weight > MAX_WEIGHT_CAPACITY) {
    errors.push(
      `Грузоподъемность должна быть от ${MIN_WEIGHT_CAPACITY} до ${MAX_WEIGHT_CAPACITY} кг`
    )
  }
  if (volume < MIN_VOLUME_CAPACITY || volume > MAX_VOLUME_CAPACITY) {
    errors.push(
      `Объем должен быть от ${MIN_VOLUME_CAPACITY} до ${MAX_VOLUME_CAPACITY} м³`
    )
  }
  return errors
}

function sortVehicles(vehicles, sortBy, order) {
  return [...vehicles].sort((a, b) => {
    const aVal = a[sortBy]
    const bVal = b[sortBy]
    if (typeof aVal === 'string') {
      return order === 'asc'
        ? aVal.localeCompare(bVal)
        : bVal.localeCompare(aVal)
    }
    return order === 'asc' ? aVal - bVal : bVal - aVal
  })
}

export function useVehicles(token) {
  const [vehicles, setVehicles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [form, setForm] = useState(emptyVehicle)
  const [editingVehicle, setEditingVehicle] = useState(null)

  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('brand')
  const [sortOrder, setSortOrder] = useState('asc')
  const [selectedVehicles, setSelectedVehicles] = useState([])

  const filteredVehicles = useMemo(() => {
    if (!searchQuery) return vehicles
    const q = searchQuery.toLowerCase()
    return vehicles.filter(v =>
      v.brand.toLowerCase().includes(q) ||
      v.licensePlate.toLowerCase().includes(q)
    )
  }, [vehicles, searchQuery])

  const sortedVehicles = useMemo(
    () => sortVehicles(filteredVehicles, sortBy, sortOrder),
    [filteredVehicles, sortBy, sortOrder]
  )

  const totalCapacity = useMemo(() => {
    return vehicles.reduce(
      (sum, v) => ({
        weight: sum.weight + (v.maxWeight || 0),
        volume: sum.volume + (v.maxVolume || 0)
      }),
      { weight: 0, volume: 0 }
    )
  }, [vehicles])

  const loadVehicles = useCallback(async () => {
    setLoading(true)
    setError(null)
    const startTime = performance.now()

    try {
      const data = await api.vehicles.list(token)
      setVehicles(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
      const duration = performance.now() - startTime
      if (FEATURES.SHOW_DEBUG_INFO) {
        console.debug(`Vehicles loaded in ${duration.toFixed(2)}ms`)
      }
    }
  }, [token])

  useEffect(() => {
    if (!token) return
    loadVehicles()
  }, [token, loadVehicles])

  const handleFormChange = useCallback((event) => {
    const { name, value } = event.target
    setForm(prev => ({ ...prev, [name]: value }))
  }, [])

  const handleSearchChange = useCallback((e) => {
    setSearchQuery(e.target.value)
  }, [])

  const handleSortChange = useCallback((column) => {
    setSortBy(prev => {
      if (prev === column) {
        setSortOrder(o => (o === 'asc' ? 'desc' : 'asc'))
        return prev
      }
      setSortOrder('asc')
      return column
    })
  }, [])

  const startEdit = useCallback((vehicle) => {
    setEditingVehicle(vehicle)
    setForm({
      brand: vehicle.brand,
      licensePlate: vehicle.licensePlate,
      maxWeight: vehicle.maxWeight,
      maxVolume: vehicle.maxVolume
    })
  }, [])

  const resetForm = useCallback(() => {
    setEditingVehicle(null)
    setForm(emptyVehicle)
  }, [])

  const validateForm = useCallback(() => {
    const plateError = validateLicensePlate(form.licensePlate)
    if (plateError) return [plateError]

    return validateCapacity(
      Number(form.maxWeight),
      Number(form.maxVolume)
    )
  }, [form])

  const handleSubmit = useCallback(async (event) => {
    event.preventDefault()

    const validationErrors = validateForm()
    if (validationErrors.length > 0) {
      setError(validationErrors.join('\n'))
      return
    }

    const payload = {
      ...form,
      maxWeight: Number(form.maxWeight),
      maxVolume: Number(form.maxVolume)
    }

    try {
      if (editingVehicle) {
        await api.vehicles.update(token, editingVehicle.id, payload)
      } else {
        await api.vehicles.create(token, payload)
      }
      resetForm()
      await loadVehicles()
    } catch (err) {
      setError(err.message)
    }
  }, [editingVehicle, form, token, validateForm, resetForm, loadVehicles])

  const handleDelete = useCallback(async (vehicle) => {
    const confirmed = window.confirm(`Удалить машину ${vehicle.licensePlate}?`)
    if (!confirmed) return
    try {
      await api.vehicles.delete(token, vehicle.id)
      await loadVehicles()
    } catch (err) {
      setError(err.message)
    }
  }, [token, loadVehicles])

  const handleBulkDelete = useCallback(async () => {
    if (selectedVehicles.length === 0) return
    const confirmed = window.confirm(
      `Удалить ${selectedVehicles.length} машин?`
    )
    if (!confirmed) return
    try {
      await Promise.all(
        selectedVehicles.map(id => api.vehicles.delete(token, id))
      )
      setSelectedVehicles([])
      await loadVehicles()
    } catch (err) {
      setError(err.message)
    }
  }, [selectedVehicles, token, loadVehicles])

  const exportVehicles = useCallback(() => {
    const csvHeader = 'Марка,Номер,Макс. вес,Макс. объем'
    const csvRows = vehicles.map(v =>
      `"${v.brand}","${v.licensePlate}",${v.maxWeight},${v.maxVolume}`
    )
    const csv = [csvHeader, ...csvRows].join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    console.log('Export URL:', url)
  }, [vehicles])

  return {
    // данные
    vehicles,
    sortedVehicles,
    totalCapacity,
    loading,
    error,

    // форма
    form,
    editingVehicle,
    handleFormChange,
    handleSubmit,
    resetForm,

    // поиск / сортировка
    searchQuery,
    handleSearchChange,
    sortBy,
    sortOrder,
    handleSortChange,

    // выбор / удаление
    selectedVehicles,
    setSelectedVehicles,
    handleDelete,
    handleBulkDelete,

    // прочее
    exportVehicles,
    setError
  }
}
