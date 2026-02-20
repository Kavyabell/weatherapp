import { useState, useEffect } from 'react'
import { SearchBar, UnitToggle } from '../components'
import { getCurrentWeather } from '../services/weatherApi'
import { UNITS } from '../utils/constants'
import {
  Thermometer,
  Droplets,
  Wind,
  Gauge,
  Eye,
  Cloud,
  Sun,
  Sunset,
  Sunrise,
} from 'lucide-react'

export default function CurrentWeather() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [data, setData] = useState(null)
  const [query, setQuery] = useState('London')
  const [units, setUnits] = useState('m')

  useEffect(() => {
    let cancelled = false
    setError(null)
    setLoading(true)
    getCurrentWeather(query, units)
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
  }, [query, units])

  const u = UNITS[units]

  return (
    <div className="max-w-5xl mx-auto animate-fade-in">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
        <SearchBar
          placeholder="Search city (e.g. London, Tokyo)"
          onSearch={setQuery}
          loading={loading}
        />
        <UnitToggle value={units} onChange={setUnits} />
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
          <div className="glass-card glass-card-hover p-8 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-2xl font-semibold text-white mb-1">
                {data.location?.name}, {data.location?.country}
              </h2>
              <p className="text-white/70 text-sm">
                {data.location?.localtime} · {data.location?.region}
              </p>
              <div className="flex items-baseline gap-3 mt-6">
                <span className="text-6xl font-bold text-white">
                  {data.current?.temperature}
                  {u.temp}
                </span>
                <span className="text-xl text-white/80">
                  Feels like {data.current?.feelslike}
                  {u.temp}
                </span>
              </div>
              <p className="text-lg text-white/90 mt-2">
                {data.current?.weather_descriptions?.[0]}
              </p>
            </div>
            <div className="flex-shrink-0">
              {data.current?.weather_icons?.[0] && (
                <img
                  src={data.current.weather_icons[0]}
                  alt={data.current.weather_descriptions?.[0]}
                  className="w-32 h-32 object-contain"
                />
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              { Icon: Wind, label: 'Wind', value: `${data.current?.wind_speed} ${u.speed}`, sub: data.current?.wind_dir },
              { Icon: Droplets, label: 'Humidity', value: `${data.current?.humidity}%` },
              { Icon: Gauge, label: 'Pressure', value: `${data.current?.pressure} ${u.pressure}` },
              { Icon: Eye, label: 'Visibility', value: `${data.current?.visibility} ${u.visibility}` },
              { Icon: Cloud, label: 'Cloud Cover', value: `${data.current?.cloudcover}%` },
              { Icon: Thermometer, label: 'UV Index', value: data.current?.uv_index },
            ].map(({ Icon, label, value, sub }) => (
              <div key={label} className="glass-card glass-card-hover p-5">
                <Icon className="w-6 h-6 text-white/70 mb-2" />
                <p className="text-white/60 text-sm">{label}</p>
                <p className="text-white font-semibold">{value}</p>
                {sub && <p className="text-white/50 text-xs mt-1">{sub}</p>}
              </div>
            ))}
          </div>

          {data.current?.astro && (
            <div className="glass-card glass-card-hover p-6">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Sun className="w-5 h-5" />
                Sun & Moon
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex items-center gap-3">
                  <Sunrise className="w-8 h-8 text-amber-400/80" />
                  <div>
                    <p className="text-white/60 text-sm">Sunrise</p>
                    <p className="text-white font-medium">{data.current.astro.sunrise}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Sunset className="w-8 h-8 text-orange-400/80" />
                  <div>
                    <p className="text-white/60 text-sm">Sunset</p>
                    <p className="text-white font-medium">{data.current.astro.sunset}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🌙</span>
                  <div>
                    <p className="text-white/60 text-sm">Moon Phase</p>
                    <p className="text-white font-medium">{data.current.astro.moon_phase}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🌕</span>
                  <div>
                    <p className="text-white/60 text-sm">Moon Illumination</p>
                    <p className="text-white font-medium">{data.current.astro.moon_illumination}%</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
