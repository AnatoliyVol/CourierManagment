import { useCallback, useEffect, useMemo, useState } from 'react'
import { api } from '../api/endpoints.js'
import { formatDate } from '../utils/format.js'

const USERS_PER_PAGE = 10

function searchUsers(users, query) {
  if (!query) return users
  const lowerQuery = query.toLowerCase()
  return users.filter(user =>
    user.name.toLowerCase().includes(lowerQuery) ||
    user.login.toLowerCase().includes(lowerQuery)
  )
}

function sortUsers(users, sortBy, sortOrder) {
  return [...users].sort((a, b) => {
    const aVal = a[sortBy]
    const bVal = b[sortBy]
    const comparison = aVal < bVal ? -1 : aVal > bVal ? 1 : 0
    return sortOrder === 'desc' ? -comparison : comparison
  })
}

export function useUsers(token) {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [roleFilter, setRoleFilter] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('name')
  const [sortOrder, setSortOrder] = useState('asc')
  const [selectedUsers, setSelectedUsers] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  const loadUsers = useCallback(async () => {
    setLoading(true)
    setError(null)
    const startTime = Date.now()
    try {
      const data = await api.users.list(token, roleFilter || undefined)
      setUsers(data)
      setTotalPages(Math.ceil(data.length / USERS_PER_PAGE))
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
      const duration = Date.now() - startTime
      console.debug(`Users loaded in ${duration}ms`)
    }
  }, [token, roleFilter])

  useEffect(() => {
    loadUsers()
  }, [loadUsers])

  useEffect(() => {
    const timer = setTimeout(() => {
      setPage(1)
    }, 300)
    return () => clearTimeout(timer)
  }, [searchQuery])

  const filteredUsers = useMemo(() => {
    let result = users
    if (searchQuery) {
      result = searchUsers(result, searchQuery)
    }
    return sortUsers(result, sortBy, sortOrder)
  }, [users, searchQuery, sortBy, sortOrder])

  const paginatedUsers = useMemo(() => {
    const start = (page - 1) * USERS_PER_PAGE
    return filteredUsers.slice(start, start + USERS_PER_PAGE)
  }, [filteredUsers, page])

  const handleSort = (column) => {
    if (sortBy === column) {
      setSortOrder(prev => (prev === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortBy(column)
      setSortOrder('asc')
    }
  }

  const handleSelectUser = (userId) => {
    setSelectedUsers(prev =>
      prev.includes(userId)
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    )
  }

  const handleSelectAll = () => {
    if (selectedUsers.length === users.length) {
      setSelectedUsers([])
    } else {
      setSelectedUsers(users.map(u => u.id))
    }
  }

  const deleteUser = async (user) => {
    const confirmed = window.confirm(
      `Удалить пользователя ${user.name} (${user.login})?`
    )
    if (!confirmed) return
    try {
      await api.users.delete(token, user.id)
      await loadUsers()
    } catch (err) {
      setError(err.message)
    }
  }

  const bulkDelete = async () => {
    if (selectedUsers.length === 0) return
    const confirmed = window.confirm(
      `Удалить ${selectedUsers.length} пользователей?`
    )
    if (!confirmed) return
    try {
      await Promise.all(
        selectedUsers.map(id => api.users.delete(token, id))
      )
      setSelectedUsers([])
      await loadUsers()
    } catch (err) {
      setError(err.message)
    }
  }

  const exportUsers = () => {
    const csv = users
      .map(u => `${u.name},${u.login},${u.role},${formatDate(u.createdAt)}`)
      .join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'users.csv'
    a.click()
  }

  return {
    users,
    paginatedUsers,
    loading,
    error,
    roleFilter,
    setRoleFilter,
    searchQuery,
    setSearchQuery,
    sortBy,
    sortOrder,
    handleSort,
    selectedUsers,
    handleSelectUser,
    handleSelectAll,
    page,
    setPage,
    totalPages,
    deleteUser,
    bulkDelete,
    exportUsers,
    reload: loadUsers,
    setError,
  }
}
