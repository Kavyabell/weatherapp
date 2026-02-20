import { useState } from 'react'
import { UnitToggle } from '../components'
import { getMarineWeather } from '../services/weatherApi'
import { UNITS } from '../utils/constants'
import { Waves, MapPin, Wind, Thermometer, Droplets, Gauge } from 'lucide-react'

export default function MarineWeather() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [data, setData] = useState(null)
  const [lat, setLat] = useState('51.5074')
  const [lon, setLon] = useState('-0.1278')
  const [units, setUnits] = useState('m')

  const handleSearch = (e) => {
    e.preventDefault()
    const latitude = parseFloat(lat)
    const longitude = parseFloat(lon)
    if (isNaN(latitude) || isNaN(longitude)) {
      setError('Please enter valid latitude and longitude.')
      return
    }
    if (latitude < -90 || latitude > 90) {
      setError('Latitude must be between -90 and 90.')
      return
    }
    if (longitude < -180 || longitude > 180) {
      setError('Longitude must be between -180 and 180.')
      return
    }
    setError(null)
    setLoading(true)
    getMarineWeather(latitude, longitude, units)
      .then(setData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }

  const u = UNITS[units]

  return (
    <div className="max-w-5xl mx-auto animate-fade-in">
      <div className="glass-card glass-card-hover p-6 mb-6">
        <div className="flex items-center gap-2 text-white/80 mb-4">
          <Waves className="w-6 h-6 text-cyan-400/90" />
          <h2 className="text-lg font-semibold">Marine & Coastal Weather</h2>
        </div>
        <p className="text-white/60 text-sm mb-6">
          Enter coordinates (latitude, longitude) for coastal or ocean locations to view weather
          conditions suitable for marine activities.
        </p>

        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4 items-end">
          <div className="flex-1 grid grid-cols-2 gap-4">
            <div>
              <label className="block text-white/70 text-sm mb-2">Latitude</label>
              <input
                type="text"
                value={lat}
                onChange={(e) => setLat(e.target.value)}
                placeholder="e.g. 51.5074"
                className="glass-input w-full"
              />
            </div>
            <div>
              <label className="block text-white/70 text-sm mb-2">Longitude</label>
              <input
                type="text"
                value={lon}
                onChange={(e) => setLon(e.target.value)}
                placeholder="e.g. -0.1278"
                className="glass-input w-full"
              />
            </div>
          </div>
          <div className="flex gap-3">
            <UnitToggle value={units} onChange={setUnits} />
            <button
              type="submit"
              disabled={loading}
              className="glass-btn-primary disabled:opacity-50"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/50 border-t-white rounded-full animate-spin" />
                  Loading
                </span>
              ) : (
                'Get Marine Weather'
              )}
            </button>
          </div>
        </form>
      </div>

      {error && (
        <div className="glass-card p-4 mb-6 border-red-400/30 bg-red-500/10 text-red-200">
          {error}
        </div>
      )}

      {data && !loading && (
        <div className="space-y-6 animate-slide-up">
          <div className="glass-card glass-card-hover p-8 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <div className="flex items-center gap-2 text-white/70 mb-2">
                <MapPin className="w-5 h-5" />
                <span>
                  {data.location?.name}, {data.location?.country}
                </span>
              </div>
              <p className="text-white/60 text-sm mb-4">
                {data.location?.lat}, {data.location?.lon} · {data.location?.localtime}
              </p>
              <div className="flex items-baseline gap-3">
                <span className="text-5xl font-bold text-white">
                  {data.current?.temperature}
                  {u.temp}
                </span>
                <span className="text-lg text-white/80">
                  Feels like {data.current?.feelslike}
                  {u.temp}
                </span>
              </div>
              <p className="text-lg text-white/90 mt-2">
                {data.current?.weather_descriptions?.[0]}
              </p>
            </div>
            {data.current?.weather_icons?.[0] && (
              <img
                src={data.current.weather_icons[0]}
                alt=""
                className="w-28 h-28 object-contain"
              />
            )}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              { Icon: Wind, label: 'Wind Speed', value: `${data.current?.wind_speed} ${u.speed}`, sub: data.current?.wind_dir },
              { Icon: Gauge, label: 'Pressure', value: `${data.current?.pressure} ${u.pressure}` },
              { Icon: Droplets, label: 'Humidity', value: `${data.current?.humidity}%` },
              { Icon: Thermometer, label: 'Visibility', value: `${data.current?.visibility} ${u.visibility}` },
              { Icon: Waves, label: 'UV Index', value: data.current?.uv_index },
              { Icon: Gauge, label: 'Cloud Cover', value: `${data.current?.cloudcover}%` },
            ].map(({ Icon, label, value, sub }) => (
              <div key={label} className="glass-card glass-card-hover p-5">
                <Icon className="w-6 h-6 text-cyan-400/80 mb-2" />
                <p className="text-white/60 text-sm">{label}</p>
                <p className="text-white font-semibold">{value}</p>
                {sub && <p className="text-white/50 text-xs mt-1">{sub}</p>}
              </div>
            ))}
          </div>

          <div className="glass-card glass-card-hover p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Marine Conditions</h3>
            <p className="text-white/70 text-sm">
              Wind direction and speed, visibility, and pressure are key factors for marine
              operations. Use this data to plan coastal activities safely.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
