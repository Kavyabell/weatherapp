import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import CurrentWeather from './pages/CurrentWeather'
import ForecastWeather from './pages/ForecastWeather'
import HistoricalWeather from './pages/HistoricalWeather'
import MarineWeather from './pages/MarineWeather'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<CurrentWeather />} />
          <Route path="forecast" element={<ForecastWeather />} />
          <Route path="historical" element={<HistoricalWeather />} />
          <Route path="marine" element={<MarineWeather />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
