import { useState, useEffect } from 'react'
import { SearchBar, UnitToggle } from '../components'
import { getHistoricalWeather } from '../services/weatherApi'
import { UNITS } from '../utils/constants'
import { History, Thermometer, Sun, Cloud } from 'lucide-react'

export default function HistoricalWeather() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [data, setData] = useState(null)
  const [query, setQuery] = useState('London')
  const [date, setDate] = useState(() => {
    const d = new Date()
    d.setDate(d.getDate() - 7)
    return d.toISOString().slice(0, 10)
  })
  const [units, setUnits] = useState('m')

  useEffect(() => {
    setError(null)
    setLoading(true)
    getHistoricalWeather(query, date, false, units)
      .then(setData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
    // eslint-disable-next-line react-hooks/exhaustive-deps -- initial load only
  }, [])

  const handleSearch = (q) => {
    setQuery(q)
    fetchHistorical(q, date, units)
  }

  const fetchHistorical = (q, d, u) => {
    setError(null)
    setLoading(true)
    getHistoricalWeather(q, d, false, u)
      .then(setData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }

  const handleDateChange = (e) => {
    const val = e.target.value
    setDate(val)
    if (query) fetchHistorical(query, val, units)
  }

  const handleUnitChange = (u) => {
    setUnits(u)
    if (query && date) fetchHistorical(query, date, u)
  }

  const u = UNITS[units]
  const historical = data?.historical ? Object.entries(data.historical)[0]?.[1] : null

  return (
    <div className="max-w-5xl mx-auto animate-fade-in">
      <div className="flex flex-col gap-4 mb-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <SearchBar placeholder="Search city for historical data" onSearch={handleSearch} loading={loading} />
          <UnitToggle value={units} onChange={handleUnitChange} />
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <label className="text-white/70 text-sm flex items-center gap-2">
            <History className="w-4 h-4" />
            Historical date:
          </label>
          <input
            type="date"
            value={date}
            onChange={handleDateChange}
            max={new Date().toISOString().slice(0, 10)}
            min="2008-07-01"
            className="glass-input w-full sm:w-auto"
          />
        </div>
      </div>

      {error && (
        <div className="glass-card p-4 mb-6 border-red-400/30 bg-red-500/10 text-red-200">
          {error}
        </div>
      )}

      {loading && !data && (
        <div className="glass-card p-16 flex justify-center">
          <div className="w-12 h-12 border-4 border-white/20 border-t-white rounded-full animate-spin" />
        </div>
      )}

      {data && historical && !loading && (
        <div className="space-y-6 animate-slide-up">
          <div className="glass-card glass-card-hover p-6">
            <h2 className="text-xl font-semibold text-white mb-1">
              {data.location?.name}, {data.location?.country}
            </h2>
            <p className="text-white/60 text-sm mb-4">{historical.date}</p>
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-3">
                <div className="glass-card p-3">
                  <Thermometer className="w-8 h-8 text-white/80" />
                </div>
                <div>
                  <p className="text-white/60 text-sm">Average Temp</p>
                  <p className="text-2xl font-bold text-white">{historical.avgtemp}{u.temp}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="glass-card p-3">
                  <Sun className="w-8 h-8 text-amber-400/80" />
                </div>
                <div>
                  <p className="text-white/60 text-sm">Sun Hours</p>
                  <p className="text-2xl font-bold text-white">{historical.sunhour}h</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="glass-card p-3">
                  <Cloud className="w-8 h-8 text-white/80" />
                </div>
                <div>
                  <p className="text-white/60 text-sm">UV Index</p>
                  <p className="text-2xl font-bold text-white">{historical.uv_index}</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              <div className="glass-card p-4">
                <p className="text-white/60 text-sm">Min</p>
                <p className="text-lg font-semibold text-white">{historical.mintemp}{u.temp}</p>
              </div>
              <div className="glass-card p-4">
                <p className="text-white/60 text-sm">Max</p>
                <p className="text-lg font-semibold text-white">{historical.maxtemp}{u.temp}</p>
              </div>
              <div className="glass-card p-4">
                <p className="text-white/60 text-sm">Total Snow</p>
                <p className="text-lg font-semibold text-white">{historical.totalsnow} cm</p>
              </div>
              <div className="glass-card p-4">
                <p className="text-white/60 text-sm">Moon Phase</p>
                <p className="text-sm font-medium text-white">{historical.astro?.moon_phase}</p>
              </div>
            </div>
            {historical.astro && (
              <div className="mt-6 pt-6 border-t border-white/10">
                <p className="text-white/70 text-sm mb-2">Sunrise / Sunset</p>
                <p className="text-white">
                  {historical.astro.sunrise} — {historical.astro.sunset}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {data && !historical && !loading && (
        <div className="glass-card p-8 text-center text-white/70">
          No historical data available for the selected date.
        </div>
      )}
    </div>
  )
}
