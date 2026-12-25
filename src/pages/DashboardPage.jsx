import { useEffect, useState } from 'react'
import { useAuth } from '../state/AuthContext.jsx'
import { getDashboard } from '../components/dashboard/dashboards.js'

export default function DashboardPage() {
  const { token, user } = useAuth()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [data, setData] = useState({})
  const { load, View } = getDashboard(user.role)

  useEffect(() => {
    let ignore = false

    const run = async () => {
      setLoading(true)
      setError(null)
      try {
        if (load) {
          const result = await load(token)
          if (!ignore) setData(result)
        }
      } catch (err) {
        if (!ignore) setError(err.message)
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    run()
    return () => {
      ignore = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, user.role])

  if (loading) {
    return <div className="card">Загрузка данных...</div>
  }

  if (error) {
    return <div className="alert danger">{error}</div>
  }

  return <View data={data} />
}