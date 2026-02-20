import { Outlet } from 'react-router-dom'
import { NavLink } from 'react-router-dom'
import { Sun, Calendar, History, Waves } from 'lucide-react'
import { NAV_ITEMS } from '../utils/constants'

const icons = { Sun, Calendar, History, Waves }

export default function Layout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-950/40 to-slate-900 relative overflow-hidden">
      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/2 -left-40 w-80 h-80 bg-cyan-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute -bottom-20 right-1/3 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <header className="relative z-10 py-6 px-4 md:px-8">
        <nav className="glass-card flex flex-wrap items-center justify-between gap-4 p-4 max-w-6xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <Sun className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-semibold text-white tracking-tight">WeatherStack</h1>
          </div>
          <ul className="flex flex-wrap gap-2">
            {NAV_ITEMS.map(({ path, label, icon: IconName }) => {
              const Icon = icons[IconName] || Sun
              return (
                <li key={path}>
                  <NavLink
                    to={path}
                    className={({ isActive }) =>
                      `flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                        isActive
                          ? 'bg-white/25 text-white'
                          : 'text-white/80 hover:bg-white/10 hover:text-white'
                      }`
                    }
                  >
                    <Icon className="w-4 h-4" />
                    {label}
                  </NavLink>
                </li>
              )
            })}
          </ul>
        </nav>
      </header>

      <main className="relative z-10 px-4 md:px-8 pb-16">
        <Outlet />
      </main>
    </div>
  )
}
