import { useState } from 'react'
import { motion } from 'framer-motion'
import { BarChart3, ArrowRight } from 'lucide-react'

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    onLogin()
  }

  return (
    <div className="relative flex min-h-screen">
      <video
        src="/iviagro.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
        aria-hidden
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a1f12]/92 via-[#0f2e1a]/88 to-[#061408]/95" />

      <div className="relative z-10 flex w-full flex-col lg:flex-row">
        <div className="flex flex-1 flex-col justify-center px-8 py-12 lg:px-16 lg:py-0 xl:px-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/20 ring-1 ring-emerald-400/30">
                <BarChart3 size={22} className="text-emerald-300" strokeWidth={1.75} />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400/80">
                  Plataforma agrícola
                </p>
                <h1 className="text-2xl font-bold tracking-tight text-white">IVI Agro</h1>
              </div>
            </div>

            <h2 className="max-w-xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
              Inteligencia visual para el campo
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-emerald-100/70">
              Video analítica, contador de uvas y otros cultivos en una sola plataforma.
              Monitorea y analiza tu producción desde video aéreo y cámaras de campo.
            </p>
          </motion.div>
        </div>

        <div className="flex flex-1 items-center justify-center px-8 py-12 lg:px-12 xl:px-20">
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="w-full max-w-[360px]"
          >
            <div className="mb-7">
              <h3 className="text-lg font-semibold tracking-tight text-white">Iniciar sesión</h3>
              <p className="mt-1 text-[11px] text-white/40">Ingresa a tu panel de monitoreo</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1.5">
                <label htmlFor="email" className="text-[11px] font-medium uppercase tracking-wider text-white/50">
                  Correo
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="usuario@empresa.cl"
                  className="w-full border-b border-white/20 bg-transparent px-0 py-2.5 text-sm text-white placeholder:text-white/25 outline-none transition focus:border-emerald-400/70"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="password" className="text-[11px] font-medium uppercase tracking-wider text-white/50">
                  Contraseña
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full border-b border-white/20 bg-transparent px-0 py-2.5 text-sm text-white placeholder:text-white/25 outline-none transition focus:border-emerald-400/70"
                />
              </div>

              <button
                type="submit"
                className="group mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-500 active:scale-[0.98]"
              >
                Ingresar
                <ArrowRight size={15} className="transition group-hover:translate-x-0.5" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
