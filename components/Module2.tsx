'use client'

import { motion, useInView } from 'framer-motion'
import { ChevronDown, CheckCircle2, ExternalLink } from 'lucide-react'
import { CaniupezRow } from '@/hooks/useCaniupezData'
import { EmbedIframe } from '@/components/EmbedIframe'
import { DataVisualization } from '@/components/DataVisualization'
import { useRef } from 'react'

interface Module2Props {
  cleanedData: CaniupezRow[]
  onNext: () => void
}

export function Module2({ cleanedData, onNext }: Module2Props) {
  const headerRef = useRef(null)
  const improvementsRef = useRef(null)
  const tableRef = useRef(null)
  const ctaRef = useRef(null)
  const headerInView = useInView(headerRef, { once: true, amount: 0.3 })
  const improvementsInView = useInView(improvementsRef, { once: true, amount: 0.3 })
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
              <p className="text-sm font-semibold text-blue-600 uppercase tracking-widest">Paso 2</p>
              <h2 className="text-4xl md:text-6xl font-bold text-gray-800">
                Limpieza y visualizacion de los datos
              </h2>
            </div>
          </div>
          <p className="text-lg text-gray-600 max-w-3xl ml-20 font-medium">
            Módulo 2: Datos completados y validados
          </p>
        </motion.div>

        {/* Data Quality Improvements */}
        <motion.div
          ref={improvementsRef}
          initial={{ opacity: 0, y: 20 }}
          animate={improvementsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="bg-blue-600 rounded-xl p-8 space-y-6 shadow-xl"
        >
          <h3 className="text-2xl font-bold text-white flex items-center gap-2">
            <span className="w-1 h-8 bg-white rounded-full"></span>
            Mejoras aplicadas
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={improvementsInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ delay: 0.1, duration: 0.4, ease: 'easeOut' }}
              className="bg-white/20 border border-white/30 rounded-lg p-4 space-y-2 hover:border-white/50 transition-colors"
            >
              <div className="flex items-center gap-2 text-white font-semibold">
                <CheckCircle2 size={20} />
                <span>Datos completados</span>
              </div>
              <p className="text-sm text-white">
                Se completaron 25 celdas incompletas.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={improvementsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
              transition={{ delay: 0.2, duration: 0.4, ease: 'easeOut' }}
              className="bg-white/20 border border-white/30 rounded-lg p-4 space-y-2 hover:border-white/50 transition-colors"
            >
              <div className="flex items-center gap-2 text-white font-semibold">
                <CheckCircle2 size={20} />
                <span>Valores validados</span>
              </div>
              <p className="text-sm text-white">
                Se validaron rangos y formatos de todas las columnas.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={improvementsInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
              transition={{ delay: 0.3, duration: 0.4, ease: 'easeOut' }}
              className="bg-white/20 border border-white/30 rounded-lg p-4 space-y-2 hover:border-white/50 transition-colors"
            >
              <div className="flex items-center gap-2 text-white font-semibold">
                <CheckCircle2 size={20} />
                <span>Formulas aplicadas</span>
              </div>
              <p className="text-sm text-white">
                En "vencimiento" , "proveedores" y en "calibre" aplicaron formulas para evitar futuros inconvenientes.
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Google Sheets - Table 2 */}
        <motion.div
          ref={tableRef}
          initial={{ opacity: 0, y: 20 }}
          animate={tableInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="space-y-8"
        >
          {/* Table 2 - Cleaned Data */}
          <div className="space-y-3">
            <div>
              <h3 className="text-2xl font-bold text-green-600 mb-2">Tabla 2: Datos COMPLETADOS Y VALIDADOS</h3>
              <p className="text-gray-600 text-sm">
                Todos los datos están completos y validados. Interactúa con la tabla: filtra, ordena y explora los datos con todas las formulas aplicadas.
              </p>
            </div>

            <div className="rounded-xl overflow-hidden shadow-xl border-2 border-green-300">
              <EmbedIframe
                src="https://docs.google.com/spreadsheets/d/1r2BFVWZ1lCCnlmsjuVUrtm4blrPET4OjJt0qoaMwjdE/edit?usp=sharing"
                title="Tabla 2: Datos completados y validados"
                className="rounded-xl block"
              />
            </div>

            <div className="bg-green-50 border border-green-300 rounded-lg p-3 flex items-start gap-2">
              <div className="text-green-600 text-lg font-bold mt-0.5">✓</div>
              <div>
                <p className="text-sm text-gray-700 font-semibold mb-1">Tabla procesada y lista para análisis</p>
                <p className="text-xs text-gray-600 mb-2">
                  Todos los {cleanedData.length} registros están completos con datos sólidos y confiables. Para acceder a la tabla en modo lector:
                </p>
                <a
                  href="https://docs.google.com/spreadsheets/d/1r2BFVWZ1lCCnlmsjuVUrtm4blrPET4OjJt0qoaMwjdE/edit?usp=sharing"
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
          </div>

          <DataVisualization cleanedData={cleanedData} />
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
            className="flex flex-col items-center gap-2 text-accent hover:text-primary transition-colors group"
          >
            <span className="text-sm font-medium">Siguiente: Visualizaciones</span>
            <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
              <ChevronDown size={24} className="group-hover:scale-110 transition-transform" />
            </motion.div>
          </motion.button>
        </motion.div>
      </div>
    </motion.section>
  )
}
