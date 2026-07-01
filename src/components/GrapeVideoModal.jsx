import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Grape } from 'lucide-react'

const RATE_PER_SECOND = 4

function useIncrementalCount(target) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    setCount(0)
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev >= target) return target
        return Math.min(prev + RATE_PER_SECOND, target)
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [target])

  return count
}

export default function GrapeVideoModal({ zone, count: targetCount, onClose }) {
  const count = useIncrementalCount(targetCount)

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4 backdrop-blur-[2px]"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 12 }}
          transition={{ duration: 0.2 }}
          className="w-full max-w-4xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400">
                Cuartel {zone.id}
              </p>
              <h2 className="text-lg font-bold tracking-tight text-gray-900">{zone.name}</h2>
            </div>
            <button
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:bg-gray-50"
            >
              <X size={18} />
            </button>
          </div>

          <div className="p-5">
            <div className="relative overflow-hidden rounded-xl bg-gray-900">
              <video
                src="/uvas.mov"
                autoPlay
                loop
                muted
                playsInline
                className="aspect-video max-h-[480px] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3">
                <div className="rounded-xl border border-white/20 bg-black/40 px-3 py-2 backdrop-blur-md">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-white/60">
                    Cultivo detectado
                  </p>
                  <p className="text-sm font-bold text-white">Uvas</p>
                </div>
                <div className="rounded-xl border border-white/20 bg-black/40 px-4 py-2 backdrop-blur-md">
                  <div className="flex items-center gap-2">
                    <Grape size={18} className="text-purple-300" />
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-white/60">
                        Contador
                      </p>
                      <p className="text-3xl font-bold tabular-nums leading-tight text-white">
                        {count.toLocaleString('es-CL')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
