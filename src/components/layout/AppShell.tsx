import { NavLink, Outlet } from 'react-router-dom'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-md px-3 py-2 text-sm font-medium transition ${
    isActive ? 'bg-teal-700 text-white' : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
  }`

export function AppShell() {
  return (
    <div className="min-h-svh">
      <header className="border-b border-stone-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-baseline gap-3">
            <NavLink to="/" className="text-lg font-semibold tracking-tight text-stone-900">
              Deadline Hub
            </NavLink>
            <span className="hidden text-sm text-stone-400 sm:inline">Academic planning</span>
          </div>
          <nav className="flex flex-wrap gap-1" aria-label="Main">
            <NavLink to="/" end className={linkClass}>
              Dashboard
            </NavLink>
            <NavLink to="/planner" className={linkClass}>
              Weekly planner
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-8">
        <Outlet />
      </main>
    </div>
  )
}
