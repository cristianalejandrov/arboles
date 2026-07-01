import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  Ruler,
  TreePine,
  Droplets,
  Calendar,
  MapPin,
  LayoutGrid,
  BarChart3,
  Bug,
  ShieldAlert,
  Microscope,
} from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  Legend,
} from 'recharts'
import FruitIcon, { getFruitKey } from './FruitIcon'
import { getZoneStats, getCropLabels, diseaseCategories, severityStyles, statusStyles, getDiseaseSummary } from '../data/zones'

const fruitBg = {
  manzana: 'bg-red-50 text-red-500',
  pera: 'bg-green-50 text-green-600',
  citrico: 'bg-yellow-50 text-yellow-600',
  mandarina: 'bg-orange-50 text-orange-500',
  limon: 'bg-lime-50 text-lime-600',
  durazno: 'bg-orange-50 text-orange-400',
  nectarina: 'bg-rose-50 text-rose-400',
  ciruela: 'bg-purple-50 text-purple-500',
  granada: 'bg-red-50 text-red-600',
  'uva-tinta': 'bg-purple-50 text-purple-600',
  'uva-blanca': 'bg-amber-50 text-amber-600',
}

const CHART_COLORS = ['#111827', '#374151', '#6b7280', '#9ca3af']

const tooltipStyle = {
  fontSize: 12,
  fontFamily: 'Inter, sans-serif',
  borderRadius: 8,
  border: '1px solid #e5e7eb',
  boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
}

function DiseasePanel({ zone, labels }) {
  const diseases = zone.diseases ?? []
  const summary = getDiseaseSummary(zone)

  if (diseases.length === 0) {
    return (
      <div className="mb-8 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-4">
        <p className="text-sm font-bold text-emerald-800">Sin enfermedades detectadas</p>
        <p className="mt-0.5 text-xs font-medium text-emerald-600">
          {labels.healthyMsg}
        </p>
      </div>
    )
  }

  return (
    <div className="mb-8">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold tracking-tight text-gray-900">
            Sanidad del cultivo
          </h3>
          <p className="text-xs font-medium text-gray-500">
            Hongos, bacterias y plagas detectadas en inspección
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {Object.entries(summary.byCategory).map(([cat, count]) => (
            <span
              key={cat}
              className={`rounded-md border px-2.5 py-1 text-xs font-semibold ${diseaseCategories[cat]?.color}`}
            >
              {count} {diseaseCategories[cat]?.label}{count > 1 ? 's' : ''}
            </span>
          ))}
          {summary.needsTreatment > 0 && (
            <span className="rounded-md border border-orange-200 bg-orange-50 px-2.5 py-1 text-xs font-semibold text-orange-700">
              {summary.needsTreatment} requiere tratamiento
            </span>
          )}
        </div>
      </div>

      <div className="grid gap-3">
        {diseases.map((d) => (
          <div
            key={d.name}
            className="rounded-xl border border-gray-200 p-5 transition hover:border-gray-300"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-600">
                  {d.category === 'plaga' ? (
                    <Bug size={20} strokeWidth={1.75} />
                  ) : d.category === 'bacteria' ? (
                    <Microscope size={20} strokeWidth={1.75} />
                  ) : (
                    <ShieldAlert size={20} strokeWidth={1.75} />
                  )}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-bold text-gray-900">{d.name}</p>
                    <span className={`rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${diseaseCategories[d.category]?.color}`}>
                      {diseaseCategories[d.category]?.label}
                    </span>
                    <span className={`rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${severityStyles[d.severity]?.color}`}>
                      {severityStyles[d.severity]?.label}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium italic text-gray-400">{d.pathogen}</p>
                  <p className="mt-1 text-xs font-medium text-gray-500">
                    Afecta: <span className="font-semibold text-gray-700">{d.affectedCrop}</span>
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-gray-900">{d.affectedTrees}</p>
                <p className="text-xs font-medium text-gray-500">{labels.plants} ({d.affectedPct}%)</p>
                <p className={`mt-1 text-xs font-bold ${statusStyles[d.status]?.color}`}>
                  {statusStyles[d.status]?.label}
                </p>
              </div>
            </div>

            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              <div className="rounded-lg bg-gray-50 px-3 py-2.5">
                <p className="text-[10px] font-bold uppercase tracking-wide text-gray-400">Síntomas</p>
                <p className="mt-0.5 text-xs font-medium text-gray-600">{d.symptoms}</p>
              </div>
              <div className="rounded-lg bg-gray-50 px-3 py-2.5">
                <p className="text-[10px] font-bold uppercase tracking-wide text-gray-400">Acción recomendada</p>
                <p className="mt-0.5 text-xs font-medium text-gray-600">{d.action}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function ZoneSummary({ zone, onUvasClick }) {
  const stats = getZoneStats(zone)
  const labels = getCropLabels(zone.cropType)

  return (
    <>
      <div className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { label: labels.total, value: zone.fruitCount.toLocaleString('es-CL') },
          { label: labels.sizeLabel, value: zone.avgSize },
          { label: labels.perUnit, value: stats.fruitsPerTree.toLocaleString('es-CL') },
          { label: 'Salud del cultivo', value: `${zone.health}%` },
        ].map(({ label, value }) => (
          <div key={label} className="rounded-xl border border-gray-200 px-5 py-4">
            <p className="text-2xl font-bold tracking-tight text-gray-900">{value}</p>
            <p className="mt-1 text-xs font-medium text-gray-500">{label}</p>
          </div>
        ))}
      </div>

      <h3 className="mb-4 text-sm font-bold tracking-tight text-gray-900">
        {labels.varietiesTitle}
      </h3>

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {zone.fruits.map((fruit) => {
          const key = getFruitKey(fruit.type)
          const pct = Math.round((fruit.count / zone.fruitCount) * 100)
          const isUvas = fruit.hasVideo && onUvasClick
          const Card = isUvas ? 'button' : 'div'

          return (
            <Card
              key={fruit.type}
              type={isUvas ? 'button' : undefined}
              onClick={isUvas ? () => onUvasClick(fruit.count) : undefined}
              className={`rounded-xl border border-gray-200 p-5 text-left transition ${
                isUvas
                  ? 'cursor-pointer hover:border-purple-400 hover:bg-purple-50/30 hover:shadow-md'
                  : 'hover:border-gray-300'
              }`}
            >
              <div
                className={`mb-4 flex h-16 w-16 items-center justify-center rounded-2xl ${fruitBg[key]}`}
              >
                <FruitIcon type={fruit.type} size={36} />
              </div>
              <p className="text-sm font-bold text-gray-900">{fruit.type}</p>
              <p className="mt-3 text-2xl font-bold tracking-tight text-gray-900">
                {fruit.count.toLocaleString('es-CL')}
              </p>
              <p className="text-xs font-medium text-gray-500">{labels.units} · {pct}% del total</p>
              <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-gray-500">
                <Ruler size={13} />
                {fruit.type === 'Uvas' ? 'Peso' : labels.sizeDetail}: {fruit.size}
              </div>
              {isUvas && (
                <p className="mt-3 text-[11px] font-semibold text-purple-600">
                  Clic para videoanalítica →
                </p>
              )}
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-gray-100">
                <div
                  className="h-full rounded-full bg-gray-900 transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </Card>
          )
        })}
      </div>

      <DiseasePanel zone={zone} labels={labels} />

      <h3 className="mb-4 text-sm font-bold tracking-tight text-gray-900">Cosecha mensual</h3>
      <div className="mb-8 grid grid-cols-5 gap-2">
        {zone.monthlyYield.map((m) => (
          <div key={m.month} className="rounded-xl border border-gray-200 px-4 py-4 text-center">
            <p className="text-xs font-bold uppercase tracking-wide text-gray-400">{m.month}</p>
            <p className="mt-2 text-lg font-bold text-gray-900">{(m.kg / 1000).toFixed(1)}t</p>
            <p className="text-xs font-medium text-gray-500">{m.kg.toLocaleString('es-CL')} kg</p>
          </div>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: Droplets, label: 'Humedad', value: `${zone.humidity}%` },
          { icon: MapPin, label: 'Área', value: zone.area },
          { icon: TreePine, label: 'Densidad', value: `${stats.densityPerHa.toLocaleString('es-CL')} ${labels.unitShort}` },
          { icon: Calendar, label: 'Última inspección', value: zone.lastInspection },
        ].map(({ icon: Icon, label, value }) => (
          <div
            key={label}
            className="flex items-center gap-3 rounded-xl border border-gray-200 px-4 py-3.5"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-600">
              <Icon size={16} strokeWidth={1.75} />
            </div>
            <div>
              <p className="text-xs font-medium text-gray-500">{label}</p>
              <p className="text-sm font-bold text-gray-900">{value}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

function ZoneCharts({ zone }) {
  const stats = getZoneStats(zone)
  const labels = getCropLabels(zone.cropType)

  const pieData = zone.fruits.map((f, i) => ({
    name: f.type.split(' ').slice(-1)[0],
    fullName: f.type,
    value: f.count,
    color: CHART_COLORS[i % CHART_COLORS.length],
  }))

  const sizeData = zone.fruits.map((f) => ({
    name: f.type.split(' ').slice(-1)[0],
    sizeCm: f.sizeCm,
  }))

  const countData = zone.fruits.map((f, i) => ({
    name: f.type.split(' ').slice(-1)[0],
    count: f.count,
    color: CHART_COLORS[i % CHART_COLORS.length],
  }))

  const diseaseChartData = (zone.diseases ?? []).map((d) => ({
    name: d.name.split(' ').slice(-1)[0],
    fullName: d.name,
    trees: d.affectedTrees,
    pct: d.affectedPct,
  }))

  return (
    <>
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { label: 'Cosecha total (5 meses)', value: `${(stats.totalYield / 1000).toFixed(1)} t` },
          { label: labels.perUnit, value: stats.fruitsPerTree.toLocaleString('es-CL') },
          { label: 'Densidad por ha', value: `${stats.densityPerHa.toLocaleString('es-CL')} ${labels.unitShort}` },
          { label: labels.sizeLabel, value: zone.avgSize },
        ].map(({ label, value }) => (
          <div key={label} className="rounded-xl border border-gray-200 px-5 py-4">
            <p className="text-xl font-bold tracking-tight text-gray-900">{value}</p>
            <p className="mt-1 text-xs font-medium text-gray-500">{label}</p>
          </div>
        ))}
      </div>

      <div className="mb-6 grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-gray-200 p-5">
          <h3 className="mb-1 text-sm font-bold text-gray-900">Cantidad por tipo</h3>
          <p className="mb-4 text-xs font-medium text-gray-500">{labels.countChart}</p>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={countData} barSize={36}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#6b7280' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#6b7280' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(v) => [v.toLocaleString('es-CL'), labels.countTooltip]}
              />
              <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                {countData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-xl border border-gray-200 p-5">
          <h3 className="mb-1 text-sm font-bold text-gray-900">Distribución porcentual</h3>
          <p className="mb-4 text-xs font-medium text-gray-500">Proporción de cada variedad</p>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={3}
                dataKey="value"
              >
                {pieData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(v, _, entry) => [
                  `${v.toLocaleString('es-CL')} (${Math.round((v / zone.fruitCount) * 100)}%)`,
                  entry.payload.fullName,
                ]}
              />
              <Legend
                formatter={(value) => <span className="text-xs font-medium text-gray-600">{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mb-6 grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-gray-200 p-5">
          <h3 className="mb-1 text-sm font-bold text-gray-900">Cosecha mensual</h3>
          <p className="mb-4 text-xs font-medium text-gray-500">Kilogramos cosechados por mes</p>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={zone.monthlyYield}>
              <defs>
                <linearGradient id={`yieldGrad-${zone.id}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#111827" stopOpacity={0.12} />
                  <stop offset="95%" stopColor="#111827" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#6b7280' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#6b7280' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(v) => [`${v.toLocaleString('es-CL')} kg`, 'Cosecha']}
              />
              <Area
                type="monotone"
                dataKey="kg"
                stroke="#111827"
                fill={`url(#yieldGrad-${zone.id})`}
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-xl border border-gray-200 p-5">
          <h3 className="mb-1 text-sm font-bold text-gray-900">{labels.sizeChartTitle}</h3>
          <p className="mb-4 text-xs font-medium text-gray-500">{labels.sizeChartDesc}</p>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={sizeData} layout="vertical" barSize={20}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" horizontal={false} />
              <XAxis
                type="number"
                domain={labels.sizeDomain}
                tick={{ fontSize: 11, fill: '#6b7280' }}
                axisLine={false}
                tickLine={false}
                unit={` ${labels.sizeUnit}`}
              />
              <YAxis
                type="category"
                dataKey="name"
                tick={{ fontSize: 11, fill: '#6b7280' }}
                axisLine={false}
                tickLine={false}
                width={60}
              />
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(v) => [`${v} ${labels.sizeUnit}`, labels.sizeDetail]}
              />
              <Bar dataKey="sizeCm" fill="#374151" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 p-5">
        <h3 className="mb-4 text-sm font-bold text-gray-900">Indicadores de la zona</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Salud', value: zone.health, max: 100, unit: '%' },
            { label: 'Humedad', value: zone.humidity, max: 100, unit: '%' },
            { label: labels.plantsCapital, value: zone.trees, max: 2500, unit: '' },
            { label: labels.total, value: zone.fruitCount, max: 60000, unit: '' },
          ].map(({ label, value, max, unit }) => (
            <div key={label}>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-medium text-gray-500">{label}</span>
                <span className="text-xs font-bold text-gray-900">
                  {value.toLocaleString('es-CL')}{unit}
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                <div
                  className="h-full rounded-full bg-gray-900 transition-all duration-700"
                  style={{ width: `${Math.min((value / max) * 100, 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {diseaseChartData.length > 0 && (
        <div className="mt-6 rounded-xl border border-gray-200 p-5">
          <h3 className="mb-1 text-sm font-bold text-gray-900">{labels.diseaseChart}</h3>
          <p className="mb-4 text-xs font-medium text-gray-500">
            Incidencia sanitaria detectada en el cuartel
          </p>
          <ResponsiveContainer width="100%" height={Math.max(160, diseaseChartData.length * 48)}>
            <BarChart data={diseaseChartData} layout="vertical" barSize={18}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11, fill: '#6b7280' }} axisLine={false} tickLine={false} />
              <YAxis
                type="category"
                dataKey="name"
                tick={{ fontSize: 10, fill: '#6b7280' }}
                axisLine={false}
                tickLine={false}
                width={72}
              />
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(v, _, entry) => [
                  `${v} ${labels.plants} (${entry.payload.pct}%)`,
                  entry.payload.fullName,
                ]}
              />
              <Bar dataKey="trees" fill="#374151" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </>
  )
}

export default function ZoneModal({ zone, onClose, onUvasClick }) {
  const [tab, setTab] = useState('resumen')

  useEffect(() => {
    setTab('resumen')
  }, [zone?.id])

  if (!zone) return null

  const tabs = [
    { id: 'resumen', label: 'Resumen', icon: LayoutGrid },
    { id: 'graficos', label: 'Gráficos', icon: BarChart3 },
  ]

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4 backdrop-blur-[2px]"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 12 }}
          transition={{ duration: 0.2 }}
          className="flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex shrink-0 items-start justify-between border-b border-gray-100 px-8 py-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400">
                Cuartel {zone.id}
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-gray-900">{zone.name}</h2>
              <p className="mt-1 text-sm font-medium text-gray-500">{zone.description}</p>
            </div>
            <button
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:bg-gray-50 hover:text-gray-900"
            >
              <X size={18} />
            </button>
          </div>

          <div className="flex shrink-0 gap-1 border-b border-gray-100 px-8 py-3">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${
                  tab === id
                    ? 'bg-gray-900 text-white'
                    : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                <Icon size={16} strokeWidth={1.75} />
                {label}
              </button>
            ))}
          </div>

          <div className="overflow-y-auto px-8 py-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={tab}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.15 }}
              >
                {tab === 'resumen' ? (
                  <ZoneSummary zone={zone} onUvasClick={onUvasClick} />
                ) : (
                  <ZoneCharts zone={zone} />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
