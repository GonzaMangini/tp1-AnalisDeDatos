'use client'

import { motion, useInView } from 'framer-motion'
import { ChevronDown, ExternalLink } from 'lucide-react'
import { CaniupezRow } from '@/hooks/useCaniupezData'
import { EmbedIframe } from '@/components/EmbedIframe'
import { useRef } from 'react'

interface Module1Props {
  rawData: CaniupezRow[]
  onNext: () => void
}

export function Module1({ rawData, onNext }: Module1Props) {
  const headerRef = useRef(null)
  const problemRef = useRef(null)
  const tableRef = useRef(null)
  const ctaRef = useRef(null)
  const headerInView = useInView(headerRef, { once: true, amount: 0.3 })
  const problemInView = useInView(problemRef, { once: true, amount: 0.3 })
  const tableInView = useInView(tableRef, { once: true, amount: 0.3 })
  const ctaInView = useInView(ctaRef, { once: true, amount: 0.3 })

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen py-10 px-4 md:px-8 bg-gradient-to-br from-gray-50 via-white to-blue-50 relative"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="space-y-4"
        >
          <div className="flex items-center gap-6">
            <div className="w-1.5 h-16 bg-gradient-to-b from-blue-500 via-blue-400 to-cyan-400 rounded-full shadow-lg" />
            <div>
              <p className="text-sm font-semibold text-blue-600 uppercase tracking-widest">Paso 1</p>
              <h2 className="text-4xl md:text-6xl font-bold text-gray-800">Elegir el problema y los datos</h2>
            </div>
          </div>
          <p className="text-lg text-gray-600 max-w-3xl ml-20 font-medium">
            Módulo 1: Datos sin completar - Control de stock Cañiupez
          </p>
        </motion.div>

        {/* Problem Statement */}
        <motion.div
          ref={problemRef}
          initial={{ opacity: 0, y: 20 }}
          animate={problemInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="w-full"
        >
          <div className="bg-red-50 border-2 border-red-300 rounded-xl p-8 md:p-12 space-y-8 shadow-lg text-center">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-800">¿Qué problema vamos a resolver?</h3>
            <p className="text-gray-700 leading-relaxed max-w-3xl mx-auto text-lg">
              La pesquera Cañiupez necesita completar sus datos de inventario. Y ademas responder algunas preguntas con datos.
            </p>
            <div className="grid sm:grid-cols-2 gap-5 max-w-5xl mx-auto">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={problemInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ delay: 0.1, duration: 0.4, ease: 'easeOut' }}
                whileHover={{ scale: 1.03 }}
                className="bg-white border-2 border-red-200 rounded-xl p-6 shadow-md flex flex-col items-center gap-2 text-center"
              >
                <span className="text-gray-800 font-semibold text-lg">Qué producto/proveedor nos genera más ganancia?</span>
                <span className="text-red-500 text-3xl font-bold">?</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={problemInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ delay: 0.2, duration: 0.4, ease: 'easeOut' }}
                whileHover={{ scale: 1.03 }}
                className="bg-white border-2 border-red-200 rounded-xl p-6 shadow-md flex flex-col items-center gap-2 text-center"
              >
                <span className="text-gray-800 font-semibold text-lg">Qué lote tenemos sobrestock?</span>
                <span className="text-red-500 text-3xl font-bold">??</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={problemInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ delay: 0.3, duration: 0.4, ease: 'easeOut' }}
                whileHover={{ scale: 1.03 }}
                className="bg-white border-2 border-red-200 rounded-xl p-6 shadow-md flex flex-col items-center gap-2 text-center"
              >
                <span className="text-gray-800 font-semibold text-lg">Qué proveedor representa el mayor valor del stock?</span>
                <span className="text-red-500 text-3xl font-bold">???</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={problemInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ delay: 0.4, duration: 0.4, ease: 'easeOut' }}
                whileHover={{ scale: 1.03 }}
                className="bg-white border-2 border-red-200 rounded-xl p-6 shadow-md flex flex-col items-center gap-2 text-center"
              >
                <span className="text-gray-800 font-semibold text-lg">Cuántos productos deberian estar en alerta?</span>
                <span className="text-red-500 text-3xl font-bold">????</span>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Tabla 1 - Datos sin completar */}
        <motion.div
          ref={tableRef}
          initial={{ opacity: 0, y: 20 }}
          animate={tableInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="space-y-3"
        >
          <div>
            <h3 className="text-2xl font-bold text-red-600 mb-2">Tabla 1: Datos SIN COMPLETAR</h3>
            <p className="text-gray-600 text-sm mb-4">
              Esta tabla contiene los datos originales con columnas incompletas. Podes ver que no hay formulas que optimicen trabajo, faltan campos e información que se puede consultar para completar.
            </p>
          </div>

          <div className="rounded-xl overflow-hidden shadow-xl border-2 border-red-300">
            <EmbedIframe
              src="https://docs.google.com/spreadsheets/d/1AtgEbkwgfZbSIeVLS5-o2krNhwQ6tLCjhKz9RwCJ0Fs/edit?usp=sharing"
              title="Tabla 1: Datos sin completar"
              className="rounded-xl block"
            />
          </div>

          <div className="bg-red-50 border border-red-300 rounded-lg p-3 flex items-start gap-2">
            <div className="text-red-600 text-lg font-bold mt-0.5">⚠</div>
            <div>
              <p className="text-sm text-gray-700 font-semibold mb-1">Tabla original sin procesar</p>
              <p className="text-xs text-gray-600 mb-2">
                Cuidado al modificar la tabla en pantalla ya que también guarda los datos automáticamente desde el Google Sheets. Para acceder a los datos de manera más fácil:
              </p>
              <a
                href="https://docs.google.com/spreadsheets/d/1AtgEbkwgfZbSIeVLS5-o2krNhwQ6tLCjhKz9RwCJ0Fs/edit?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:from-green-600 hover:to-green-700 transition-all duration-300 shadow-md hover:shadow-lg"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM19 18H6c-2.21 0-4-1.79-4-4s1.79-4 4-4h.71C7.37 7.69 9.48 6 12 6c3.04 0 5.5 2.46 5.5 5.5v.5H19c1.66 0 3 1.34 3 3s-1.34 3-3 3z"/>
                </svg>
                Abrir en Google Sheets
                <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          ref={ctaRef}
          initial={{ opacity: 0, y: 20 }}
          animate={ctaInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex justify-center pt-8"
        >
          <motion.button
            type="button"
            onClick={(e) => {
              onNext()
              e.currentTarget.blur()
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex flex-col items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors group"
          >
            <span className="text-sm font-medium">Siguiente: Limpieza de datos</span>
            <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
              <ChevronDown size={24} className="group-hover:scale-110 transition-transform" />
            </motion.div>
          </motion.button>
        </motion.div>
      </div>
    </motion.section>
  )
}
