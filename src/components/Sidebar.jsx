import {
  Home,
  Bell,
  Radar,
  MapPin,
  Calendar,
  Users,
  Settings,
  LogOut,
  Grape,
} from 'lucide-react'

const navItems = [
  { icon: Home, label: 'Dashboard', active: true },
  { icon: Bell, label: 'Alertas' },
  { icon: Radar, label: 'Monitoreo' },
  { icon: MapPin, label: 'Mapa' },
  { icon: Calendar, label: 'Calendario' },
  { icon: Users, label: 'Equipo' },
]

export default function Sidebar({ onLogout }) {
  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-[220px] flex-col border-r border-gray-200 bg-white">
      <div className="flex items-center gap-2.5 border-b border-gray-100 px-5 py-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-800">
          <Grape size={16} className="text-white" />
        </div>
        <div>
          <span className="block text-sm font-bold tracking-tight text-gray-900">IVI Agro</span>
          <span className="block text-[10px] font-medium text-gray-400">Video analítica</span>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-0.5 p-3">
        {navItems.map(({ icon: Icon, label, active }) => (
          <button
            key={label}
            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
              active
                ? 'bg-gray-100 text-gray-900'
                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            <Icon size={18} strokeWidth={active ? 2 : 1.75} />
            {label}
          </button>
        ))}
      </nav>

      <div className="border-t border-gray-100 p-3">
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-500 transition-colors hover:bg-gray-50 hover:text-gray-900">
          <Settings size={18} strokeWidth={1.75} />
          Configuración
        </button>
        <button
          onClick={onLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-500 transition-colors hover:bg-gray-50 hover:text-gray-900"
        >
          <LogOut size={18} strokeWidth={1.75} />
          Salir
        </button>
      </div>
    </aside>
  )
}
