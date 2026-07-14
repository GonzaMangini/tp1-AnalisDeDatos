'use client'

import { motion, useInView } from 'framer-motion'
import { CaniupezRow } from '@/hooks/useCaniupezData'
import { CheckCircle2, TrendingUp, BarChart3, Target } from 'lucide-react'
import { useRef } from 'react'

interface ConclusionSectionProps {
  cleanedData: CaniupezRow[]
  onRestart: () => void
}

export function ConclusionSection({ cleanedData, onRestart }: ConclusionSectionProps) {
  const titleRef = useRef(null)
  const nextActionRef = useRef(null)
  const summaryRef = useRef(null)

  const titleInView = useInView(titleRef, { once: true, amount: 0.3 })
  const nextActionInView = useInView(nextActionRef, { once: true, amount: 0.3 })
  const summaryInView = useInView(summaryRef, { once: true, amount: 0.3 })

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen py-10 px-4 md:px-8 bg-gradient-to-br from-gray-50 via-white to-blue-50"
    >
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Main Title */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 20 }}
          animate={titleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="text-center space-y-4"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-gray-800">
            Conclusiones y
            <br />
            recomendaciones
          </h2>
          <p className="text-gray-600 text-lg">
            Síntesis del análisis de datos de Cañiupez
          </p>
        </motion.div>

        {/* Next Action Section */}
        <motion.div
          ref={nextActionRef}
          initial={{ opacity: 0, y: 20 }}
          animate={nextActionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="bg-gradient-to-r from-blue-600 to-cyan-500 border-2 border-blue-400 rounded-xl p-8 space-y-6 shadow-xl"
        >
          <h3 className="text-3xl font-bold text-white text-center">
            Próxima acción de Cañiupez según los datos
          </h3>
          <div className="space-y-4">
            {[
              {
                title: '1. Priorizar la venta del lote 79261301 (la decisión más importante)',
                description: 'Es el lote con mayor cantidad de stock (244 cajas). Si ese lote no rota, inmoviliza gran parte del capital del inventario. Conviene: darle prioridad en las ventas, ofrecer descuentos por volumen, utilizarlo primero en los despachos (criterio FEFO/FIFO según vencimiento).',
                color: 'bg-white/20'
              },
              {
                title: '2. Reducir la dependencia de Cañiupez',
                description: 'El valor del stock está muy concentrado en un proveedor: Cañiupez: $237.120 (≈74% del inventario), Conarpesa: $85.260 (≈26%). Esto implica un riesgo si aumenta el precio, hay demoras en las entregas o problemas de abastecimiento. Buscaría equilibrar las compras futuras.',
                color: 'bg-white/15'
              },
              {
                title: '3. Corregir registros incompletos',
                description: 'Hay registros con datos faltantes (principalmente fecha de vencimiento o información del producto). Sin esos datos es difícil: aplicar FEFO, controlar trazabilidad, generar alertas de vencimiento.',
                color: 'bg-white/20'
              },
              {
                title: '4. Controlar lotes muy pequeños',
                description: 'Existen numerosos lotes con 1 a 3 cajas. Mantener muchos lotes abiertos ocupa espacio y complica la logística. Convendría: venderlos primero, evitar seguir fragmentando el stock.',
                color: 'bg-white/15'
              }
            ].map((action, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + idx * 0.1 }}
                className={`${action.color} rounded-lg p-4 border border-white/30`}
              >
                <h4 className="font-bold text-white mb-2">{action.title}</h4>
                <p className="text-white/90 text-sm leading-relaxed">{action.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Final Summary */}
        <motion.div
          ref={summaryRef}
          initial={{ opacity: 0, y: 20 }}
          animate={summaryInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="bg-blue-50 border-2 border-blue-300 rounded-xl p-8 space-y-4 shadow-lg text-center"
        >
          <p className="text-gray-700 leading-relaxed">
            El análisis de datos de la pesquera Cañiupez demuestra que con procesos adecuados de
            limpieza y validación, es posible obtener información confiable para optimizar operaciones,
            reducir pérdidas por vencimientos y mejorar la gestión de inventario.
          </p>
          <p className="text-gray-800 font-semibold">
            Los datos son el poder para tomar mejores decisiones estratégicas.
          </p>
        </motion.div>

        

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex justify-center pt-8"
        >
          <motion.button
            type="button"
            onClick={(e) => {
              onRestart()
              e.currentTarget.blur()
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all"
          >
            Volver al inicio
          </motion.button>
        </motion.div>
      </div>
    </motion.section>
  )
}
