import { useState, useEffect } from 'react'
import { SearchBar, UnitToggle } from '../components'
import { getForecastWeather } from '../services/weatherApi'
import { UNITS } from '../utils/constants'
import { Calendar, Thermometer, Droplets, Wind } from 'lucide-react'

export default function ForecastWeather() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [data, setData] = useState(null)
  const [query, setQuery] = useState('London')
  const [units, setUnits] = useState('m')
  const [days, setDays] = useState(7)

  useEffect(() => {
    let cancelled = false
    setError(null)
    setLoading(true)
    getForecastWeather(query, days, false, units)
      .then((res) => {
        if (!cancelled) setData(res)
      })
      .catch((err) => {
        if (!cancelled) setError(err.message)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => { cancelled = true }
  }, [query, units, days])

  const u = UNITS[units]
  const forecast = data?.forecast ? Object.entries(data.forecast) : []

  return (
    <div className="max-w-5xl mx-auto animate-fade-in">
      <div className="flex flex-col gap-4 mb-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <SearchBar
            placeholder="Search city for forecast"
            onSearch={setQuery}
            loading={loading}
          />
          <UnitToggle value={units} onChange={setUnits} />
        </div>
        <div className="flex items-center gap-3">
          <span className="text-white/70 text-sm">Forecast days:</span>
          <div className="flex rounded-xl overflow-hidden border border-white/20 bg-white/5 backdrop-blur-md">
            {[3, 5, 7, 14].map((d) => (
              <button
                key={d}
                onClick={() => setDays(d)}
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  days === d ? 'bg-white/25 text-white' : 'text-white/70 hover:bg-white/10'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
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

      {data && !loading && (
        <div className="space-y-6 animate-slide-up">
          <div className="glass-card glass-card-hover p-4">
            <h2 className="text-xl font-semibold text-white mb-1">
              {data.location?.name}, {data.location?.country}
            </h2>
            <p className="text-white/60 text-sm">{data.location?.region}</p>
          </div>

          {forecast.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {forecast.map(([dateStr, day]) => (
                <div key={dateStr} className="glass-card glass-card-hover p-5">
                  <div className="flex items-center gap-2 text-white/70 mb-3">
                    <Calendar className="w-4 h-4" />
                    <span className="font-medium">{dateStr}</span>
                  </div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-bold text-white">
                      {day.maxtemp}
                      {u.temp}
                    </span>
                    {day.weather_icons?.[0] && (
                      <img
                        src={day.weather_icons[0]}
                        alt=""
                        className="w-14 h-14 object-contain"
                      />
                    )}
                  </div>
                  <p className="text-white/80 text-sm mb-4">{day.weather_descriptions?.[0]}</p>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex items-center gap-2 text-white/70">
                      <Thermometer className="w-4 h-4" />
                      <span>Low: {day.mintemp}{u.temp}</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/70">
                      <Droplets className="w-4 h-4" />
                      <span>Rain: {day.daily_chance_of_rain}%</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/70">
                      <Wind className="w-4 h-4" />
                      <span>{day.maxwind_speed} {u.speed}</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/70">
                      <span>UV: {day.uv_index}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="glass-card p-8 text-center text-white/70">
              No forecast data available for this location.
            </div>
          )}
        </div>
      )}
    </div>
  )
}
