import { Grape, Sprout, Activity, Map } from 'lucide-react'
import { kpiData } from '../data/zones'

const iconMap = {
  grape: Grape,
  vine: Sprout,
  heart: Activity,
  map: Map,
}

export default function KpiCards() {
  return (
    <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
      {kpiData.map((kpi) => {
        const Icon = iconMap[kpi.icon]
        return (
          <div
            key={kpi.label}
            className="rounded-xl border border-gray-200 bg-white px-5 py-4"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-700">
                <Icon size={20} strokeWidth={1.75} />
              </div>
              <div>
                <p className="text-xl font-bold tracking-tight text-gray-900">{kpi.value}</p>
                <p className="text-xs font-medium text-gray-500">{kpi.label}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
