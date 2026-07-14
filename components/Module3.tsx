'use client'

import { motion, useInView } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useRef } from 'react'

interface Module3Props {
  onNext: () => void
}

export function Module3({ onNext }: Module3Props) {
  const headerRef = useRef(null)
  const mlSectionRef = useRef(null)
  const agentSectionRef = useRef(null)
  const salesAgentRef = useRef(null)
  const headerInView = useInView(headerRef, { once: true, amount: 0.3 })
  const mlSectionInView = useInView(mlSectionRef, { once: true, amount: 0.3 })
  const agentSectionInView = useInView(agentSectionRef, { once: true, amount: 0.3 })
  const salesAgentInView = useInView(salesAgentRef, { once: true, amount: 0.3 })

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
              <p className="text-sm font-semibold text-blue-600 uppercase tracking-widest">Paso 3</p>
              <h2 className="text-4xl md:text-6xl font-bold text-gray-800">
                Visualización de datos
              </h2>
            </div>
          </div>
          <p className="text-lg text-gray-600 max-w-3xl ml-20 font-medium">
            Módulo 3: Gráficos e insights del análisis
          </p>
        </motion.div>

        {/* Machine Learning Section */}
        <motion.div
          ref={mlSectionRef}
          initial={{ opacity: 0, y: 20 }}
          animate={mlSectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50 border-2 border-purple-300 rounded-xl p-8 space-y-6 shadow-xl"
        >
          <div className="flex items-center gap-3">
            <div className="w-1 h-12 bg-gradient-to-b from-purple-600 to-blue-500 rounded-full"></div>
            <h3 className="text-3xl font-bold text-gray-800">
              Predicción inteligente de insumos
            </h3>
          </div>
          
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={mlSectionInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ delay: 0.1, duration: 0.4, ease: 'easeOut' }}
              className="bg-white/70 rounded-lg p-6 border border-purple-200"
            >
              <h4 className="text-xl font-bold text-purple-700 mb-3">¿Cuál es la idea?</h4>
              <p className="text-gray-700 leading-relaxed">
                Una de las mejoras que propongo es implementar un modelo de Machine Learning que ayude a predecir los insumos necesarios antes de comenzar la producción.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={mlSectionInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ delay: 0.2, duration: 0.4, ease: 'easeOut' }}
              className="bg-white/70 rounded-lg p-6 border border-blue-200"
            >
              <h4 className="text-xl font-bold text-blue-700 mb-3">¿Cómo funciona?</h4>
              <p className="text-gray-700 leading-relaxed">
                A medida que ingresa pescado a la planta, el sistema analizaría información como el tipo de producto, el calibre y la cantidad recibida. Basándose en datos históricos, podría estimar automáticamente cuántas cajas, etiquetas, bolsas u otros insumos serán necesarios para procesar esa producción.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={mlSectionInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ delay: 0.3, duration: 0.4, ease: 'easeOut' }}
                className="bg-purple-100 rounded-lg p-4 border border-purple-300 text-center"
              >
                <div className="text-3xl font-bold text-purple-700 mb-2">🤖</div>
                <p className="text-sm font-semibold text-gray-800">Machine Learning</p>
                <p className="text-xs text-gray-600 mt-1">Análisis predictivo</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={mlSectionInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ delay: 0.4, duration: 0.4, ease: 'easeOut' }}
                className="bg-blue-100 rounded-lg p-4 border border-blue-300 text-center"
              >
                <div className="text-3xl font-bold text-blue-700 mb-2">📊</div>
                <p className="text-sm font-semibold text-gray-800">Datos Históricos</p>
                <p className="text-xs text-gray-600 mt-1">Patrones de producción</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={mlSectionInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ delay: 0.5, duration: 0.4, ease: 'easeOut' }}
                className="bg-cyan-100 rounded-lg p-4 border border-cyan-300 text-center"
              >
                <div className="text-3xl font-bold text-cyan-700 mb-2">⚡</div>
                <p className="text-sm font-semibold text-gray-800">Automatización</p>
                <p className="text-xs text-gray-600 mt-1">Estimación en tiempo real</p>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Sales Agent Section */}
        <motion.div
          ref={salesAgentRef}
          initial={{ opacity: 0, y: 20 }}
          animate={salesAgentInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 border-2 border-orange-300 rounded-xl p-8 space-y-6 shadow-xl"
        >
          <div className="flex items-center gap-3">
            <div className="w-1 h-12 bg-gradient-to-b from-orange-600 to-amber-500 rounded-full"></div>
            <h3 className="text-3xl font-bold text-gray-800">
              Agente inteligente para optimización de ventas
            </h3>
          </div>
          
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={salesAgentInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ delay: 0.1, duration: 0.4, ease: 'easeOut' }}
              className="bg-white/70 rounded-lg p-6 border border-orange-200"
            >
              <h4 className="text-xl font-bold text-orange-700 mb-3">¿Cuál es la idea?</h4>
              <p className="text-gray-700 leading-relaxed">
                Propongo incorporar un agente inteligente que analice continuamente el stock disponible y organice automáticamente los lotes para su salida a venta.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={salesAgentInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ delay: 0.2, duration: 0.4, ease: 'easeOut' }}
              className="bg-white/70 rounded-lg p-6 border border-amber-200"
            >
              <h4 className="text-xl font-bold text-amber-700 mb-3">¿Cómo funciona?</h4>
              <p className="text-gray-700 leading-relaxed">
                El agente identificaría los lotes con menor cantidad de cajas disponibles y los priorizaría al momento de preparar pedidos, siempre respetando la fecha de producción y vencimiento. De esta forma, los lotes con pocas unidades no quedarían inmovilizados en el depósito y tendrían mayores posibilidades de venderse antes de vencer.
              </p>
              <p className="text-gray-700 leading-relaxed mt-3">
                Además, cuando un lote alcance un nivel crítico de stock (por ejemplo, menos de 15 cajas), el sistema podría generar una alerta y recomendar incluirlo en las próximas ventas o promociones.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={salesAgentInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ delay: 0.3, duration: 0.4, ease: 'easeOut' }}
                className="bg-orange-100 rounded-lg p-4 border border-orange-300 text-center"
              >
                <div className="text-3xl font-bold text-orange-700 mb-2">📊</div>
                <p className="text-sm font-semibold text-gray-800">Análisis Continuo</p>
                <p className="text-xs text-gray-600 mt-1">Stock disponible en tiempo real</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={salesAgentInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ delay: 0.4, duration: 0.4, ease: 'easeOut' }}
                className="bg-amber-100 rounded-lg p-4 border border-amber-300 text-center"
              >
                <div className="text-3xl font-bold text-amber-700 mb-2">🎯</div>
                <p className="text-sm font-semibold text-gray-800">Priorización Inteligente</p>
                <p className="text-xs text-gray-600 mt-1">Lotes con menor cantidad</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={salesAgentInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ delay: 0.5, duration: 0.4, ease: 'easeOut' }}
                className="bg-yellow-100 rounded-lg p-4 border border-yellow-300 text-center"
              >
                <div className="text-3xl font-bold text-yellow-700 mb-2">⚠️</div>
                <p className="text-sm font-semibold text-gray-800">Alertas Críticas</p>
                <p className="text-xs text-gray-600 mt-1">Stock bajo (&lt;15 cajas)</p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  )
}
