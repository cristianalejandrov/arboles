import { useState } from 'react'
import { motion } from 'framer-motion'
import { zones, getCropLabels } from '../data/zones'

const zoneCenters = {
  1: { x: 25, y: 24 },
  2: { x: 75, y: 24 },
  3: { x: 25, y: 74 },
  4: { x: 75, y: 74 },
}

function MapView({ hoveredZone, setHoveredZone, onZoneClick }) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg">
      <img
        src="/mapa-pastizales.png"
        alt="Mapa aéreo"
        className="h-full w-full object-cover"
        draggable={false}
      />

      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        {zones.map((zone) => {
          const isHovered = hoveredZone === zone.id
          return (
            <polygon
              key={zone.id}
              points={zone.polygon}
              fill={isHovered ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.06)'}
              stroke={isHovered ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.45)'}
              strokeWidth={isHovered ? 0.35 : 0.2}
              className="cursor-pointer transition-all duration-200"
              onMouseEnter={() => setHoveredZone(zone.id)}
              onMouseLeave={() => setHoveredZone(null)}
              onClick={() => onZoneClick(zone)}
            />
          )
        })}
      </svg>

      {zones.map((zone) => {
        const center = zoneCenters[zone.id]
        const isHovered = hoveredZone === zone.id
        return (
          <button
            key={`label-${zone.id}`}
            className="absolute flex -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center transition-transform duration-200"
            style={{ left: `${center.x}%`, top: `${center.y}%` }}
            onMouseEnter={() => setHoveredZone(zone.id)}
            onMouseLeave={() => setHoveredZone(null)}
            onClick={() => onZoneClick(zone)}
          >
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg font-bold tracking-tight text-white transition-all duration-200 ${
                isHovered ? 'scale-110 bg-gray-900/80 shadow-lg' : 'bg-gray-900/60 shadow-md backdrop-blur-sm'
              }`}
            >
              {zone.id}
            </span>
          </button>
        )
      })}

      {hoveredZone && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-3 left-3 rounded-lg border border-gray-200 bg-white/95 px-3 py-2 text-xs font-medium text-gray-700 shadow-sm backdrop-blur-sm"
        >
          Cuartel {hoveredZone} — {zones.find((z) => z.id === hoveredZone)?.name}
        </motion.div>
      )}
    </div>
  )
}

export default function PastureMap({ onZoneClick }) {
  const [hoveredZone, setHoveredZone] = useState(null)

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
        <div>
          <h2 className="text-base font-bold tracking-tight text-gray-900">Vistas</h2>
          <p className="text-sm font-medium text-gray-500">4 cuarteles · clic para detalle</p>
        </div>
      </div>

      <div className="p-4">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
          Mapa de cuarteles
        </p>
        <MapView
          hoveredZone={hoveredZone}
          setHoveredZone={setHoveredZone}
          onZoneClick={onZoneClick}
        />
      </div>

      <div className="grid grid-cols-2 gap-2 border-t border-gray-100 p-4 sm:grid-cols-4">
        {zones.map((zone) => (
          <button
            key={zone.id}
            onClick={() => onZoneClick(zone)}
            onMouseEnter={() => setHoveredZone(zone.id)}
            onMouseLeave={() => setHoveredZone(null)}
            className={`rounded-lg border px-4 py-3 text-left transition-all duration-150 ${
              hoveredZone === zone.id
                ? 'border-gray-900 bg-gray-50'
                : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
          >
            <span className="text-xs font-bold text-gray-900">Cuartel {zone.id}</span>
            <p className="mt-0.5 text-sm font-medium text-gray-600">{zone.name}</p>
            <p className="mt-1 text-xs font-medium text-gray-400">
              {zone.primaryCrop} · {zone.fruitCount.toLocaleString('es-CL')} {getCropLabels(zone.cropType).units}
            </p>
          </button>
        ))}
      </div>
    </div>
  )
}
