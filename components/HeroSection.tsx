'use client'

import { motion, useInView } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useRef } from 'react'

interface HeroSectionProps {
  onNext: () => void
}

export function HeroSection({ onNext }: HeroSectionProps) {
  const nombreRef = useRef(null)
  const tituloRef = useRef(null)
  const introRef = useRef(null)

  const nombreInView = useInView(nombreRef, { once: true, amount: 0.3 })
  const tituloInView = useInView(tituloRef, { once: true, amount: 0.3 })
  const introInView = useInView(introRef, { once: true, amount: 0.3 })

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 via-white to-blue-50 px-4 relative py-10"
    >
      <div className="text-center max-w-4xl mx-auto space-y-8">
        {/* Nombre */}
        <motion.div
          ref={nombreRef}
          initial={{ opacity: 0, y: 20 }}
          animate={nombreInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="space-y-2"
        >
          <p className="text-lg text-blue-600 font-medium tracking-widest uppercase opacity-90">Presentación Interactiva</p>
          <h1 className="text-6xl md:text-8xl font-bold text-gray-800">Mangini Gonzalo</h1>
        </motion.div>

        {/* Título principal */}
        <motion.div
          ref={tituloRef}
          initial={{ opacity: 0, y: 20 }}
          animate={tituloInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="space-y-4"
        >
          <h2 className="text-3xl md:text-6xl font-bold text-gray-800 leading-tight text-balance">
            El poder de los datos dentro de Cañiupez
          </h2>
          <div className="w-32 h-1.5 bg-gradient-to-r from-blue-500 via-blue-400 to-cyan-400 mx-auto rounded-full shadow-lg" />
        </motion.div>

        {/* Introducción */}
        <motion.div
          ref={introRef}
          initial={{ opacity: 0, y: 20 }}
          animate={introInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="space-y-4"
        >
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Desde la eleccion de la pesquera Cañiupez, para la carga de datos no sensibles y simulados como la
            gestión de congelados y optimización de recursos. Hasta como aplicar un agente donde pueda gestionar tares basicas dentro
            de la pesquera y sus datos.
          </p>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="pt-8"
        >
          <motion.button
            type="button"
            onClick={(e) => {
              onNext()
              e.currentTarget.blur()
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mx-auto flex flex-col items-center gap-2 text-accent hover:text-primary transition-colors"
          >
            <span className="text-sm font-medium">Explorar</span>
            <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
              <ChevronDown size={24} />
            </motion.div>
          </motion.button>
        </motion.div>
      </div>
    </motion.section>
  )
}
