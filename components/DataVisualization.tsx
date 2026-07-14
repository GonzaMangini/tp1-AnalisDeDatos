'use client'

import { motion, useInView } from 'framer-motion'
import { CaniupezRow } from '@/hooks/useCaniupezData'
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from 'recharts'
import { useRef } from 'react'

interface DataVisualizationProps {
  cleanedData: CaniupezRow[]
}

export function DataVisualization({ cleanedData }: DataVisualizationProps) {
  const chartsRef = useRef(null)
  const metricsRef = useRef(null)
  const problemsRef = useRef(null)
  const chartsInView = useInView(chartsRef, { once: true, amount: 0.3 })
  const metricsInView = useInView(metricsRef, { once: true, amount: 0.3 })
  const problemsInView = useInView(problemsRef, { once: true, amount: 0.3 })
  const lotesAnalysis = cleanedData.reduce(
    (acc, row) => {
      const loteKey = `${row.Lote}-${row.Producto}`
      const cantidad = parseInt(row.Cantidad_x_Plato as string) || 0
      const existing = acc.find((l) => l.loteKey === loteKey)
      if (existing) {
        existing.cajas += cantidad
      } else {
        acc.push({
          loteKey,
          lote: row.Lote,
          name: `${row.Lote}`,
          producto: row.Producto,
          cajas: cantidad,
          value: cantidad,
        })
      }
      return acc
    },
    [] as { loteKey: string; lote: string; name: string; producto: string; cajas: number; value: number }[]
  )

  const topLotes = lotesAnalysis
    .sort((a, b) => b.cajas - a.cajas)
    .slice(0, 3)
    .map((lot) => ({
      name: lot.producto,
      lote: lot.lote,
      displayLabel: lot.lote,
      value: lot.cajas,
      fill: '#3b82f6',
    }))

  const comparacionProveedores = [
    { name: 'Cañiupez', value: 237120, percentage: 73.55 },
    { name: 'Conarpesa', value: 85260, percentage: 26.45 },
  ]

  const colorPalette = ['#3b82f6', '#06b6d4', '#10b981']

  const topLotesWithColors = topLotes.map((lot, idx) => ({
    ...lot,
    fill: colorPalette[idx % colorPalette.length],
    color: colorPalette[idx % colorPalette.length],
  }))

  return (
    <>
      {/* Charts Grid */}
      <motion.div
        ref={chartsRef}
        initial={{ opacity: 0, y: 20 }}
        animate={chartsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="grid md:grid-cols-2 gap-8"
      >
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={chartsInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
          transition={{ delay: 0.1, duration: 0.4, ease: 'easeOut' }}
          className="bg-gradient-to-br from-blue-50 via-blue-50 to-cyan-50 border-2 border-blue-300 rounded-xl p-8 shadow-xl hover:shadow-2xl transition-shadow duration-300"
        >
          <h3 className="text-xl font-bold text-gray-800 mb-2 flex items-center gap-2">
            <span className="w-1 h-6 bg-gradient-to-b from-blue-600 to-cyan-500 rounded-full"></span>
            Lotes con más cajas
          </h3>
          <p className="text-sm text-gray-600 mb-6">Top 3 lotes ordenados por cantidad de cajas</p>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart
              data={topLotesWithColors}
              layout="vertical"
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              barSize={40}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e7ff" horizontal={true} vertical={false} />
              <XAxis
                type="number"
                stroke="#6b7280"
                style={{ fontSize: '13px', fontWeight: '500' }}
                tickFormatter={(value) => `${value}`}
              />
              <YAxis
                dataKey="lote"
                type="category"
                stroke="#6b7280"
                style={{ fontSize: '14px', fontWeight: '600' }}
                width={60}
                tickFormatter={(value) => `Lote ${value}`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: '2px solid #3b82f6',
                  borderRadius: '12px',
                  color: '#1f2937',
                  padding: '16px',
                  boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
                }}
                formatter={(value: number | string) => {
                  return [
                    <span key="value" className="font-bold text-blue-600">{value} cajas</span>,
                    'Cantidad',
                  ]
                }}
                labelFormatter={(_label: string, payload: { payload?: { name?: string } }[]) => {
                  const data = payload?.[0]?.payload
                  return (
                    <div className="font-semibold text-gray-800">
                      {data?.name || `Lote ${_label}`}
                    </div>
                  )
                }}
                cursor={{ fill: 'rgba(59, 130, 246, 0.1)' }}
              />
              <Bar
                dataKey="value"
                name="Cajas"
                radius={[0, 12, 12, 0]}
                animationDuration={1000}
                animationEasing="ease-out"
              >
                {topLotesWithColors.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={colorPalette[index % colorPalette.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={chartsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ delay: 0.3, duration: 0.4, ease: 'easeOut' }}
            className="mt-4 flex justify-center gap-6"
          >
            {topLotesWithColors.map((lote, index) => (
              <div key={index} className="flex items-center gap-2">
                <div
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: colorPalette[index % colorPalette.length] }}
                />
                <span className="text-sm font-medium text-gray-700">
                  Lote {lote.lote}: {lote.value} cajas
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={chartsInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
          transition={{ delay: 0.2, duration: 0.4, ease: 'easeOut' }}
          className="bg-gradient-to-br from-cyan-50 via-cyan-50 to-teal-50 border-2 border-cyan-300 rounded-xl p-8 shadow-xl hover:shadow-2xl transition-shadow duration-300"
        >
          <h3 className="text-xl font-bold text-gray-800 mb-2 flex items-center gap-2">
            <span className="w-1 h-6 bg-gradient-to-b from-cyan-600 to-teal-500 rounded-full"></span>
            Distribución por proveedor
          </h3>
          <p className="text-sm text-gray-600 mb-6">Comparación de valor del stock: Cañiupez vs Conarpesa</p>
          <ResponsiveContainer width="100%" height={350}>
            <PieChart>
              <Pie
                data={comparacionProveedores}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
                animationDuration={1000}
                animationEasing="ease-out"
                label={({ percent }: { percent?: number }) => (percent ? `${(percent * 100).toFixed(1)}%` : '')}
                labelLine={false}
              >
                {comparacionProveedores.map((_entry, index) => (
                  <Cell key={`cell-${index}`} fill={colorPalette[index % colorPalette.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: '2px solid #06b6d4',
                  borderRadius: '12px',
                  color: '#1f2937',
                  padding: '16px',
                  boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
                }}
                formatter={(value: number | string) => {
                  return [
                    <span key="value" className="font-bold text-cyan-600">
                      ${Number(value).toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>,
                    'Valor del stock',
                  ]
                }}
              />
              <Legend
                verticalAlign="bottom"
                height={36}
                iconType="circle"
                wrapperStyle={{ fontSize: '13px', fontWeight: '500' }}
              />
            </PieChart>
          </ResponsiveContainer>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={chartsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ delay: 0.4, duration: 0.4, ease: 'easeOut' }}
            className="mt-4 grid grid-cols-2 gap-3"
          >
            {comparacionProveedores.map((prov, index) => (
              <div key={index} className="flex items-center gap-2 bg-white p-3 rounded-lg shadow-sm">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: colorPalette[index % colorPalette.length] }}
                />
                <span className="text-sm font-medium text-gray-700">
                  {prov.name}:{' '}
                  <span className="font-bold text-cyan-600">
                    ${prov.value.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>{' '}
                  ({prov.percentage.toFixed(1)}%)
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Key Metrics */}
      <motion.div
        ref={metricsRef}
        initial={{ opacity: 0, y: 20 }}
        animate={metricsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="grid md:grid-cols-3 gap-6"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={metricsInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ delay: 0.1, duration: 0.4, ease: 'easeOut' }}
          className="bg-blue-100 border-2 border-blue-300 rounded-xl p-6 space-y-3 shadow-lg"
        >
          <h4 className="font-bold text-lg text-gray-800">Total de lotes en alerta</h4>
          <p className="text-4xl font-bold text-blue-600">28</p>
          <p className="text-gray-600">Alertas generadas</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={metricsInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ delay: 0.2, duration: 0.4, ease: 'easeOut' }}
          className="bg-cyan-100 border-2 border-cyan-300 rounded-xl p-6 space-y-3 shadow-lg"
        >
          <h4 className="font-bold text-lg text-gray-800">Provedor principal</h4>
          <p className="text-4xl font-bold text-cyan-600">Cañiupez</p>
          <p className="text-gray-600">Proveedor mas grande</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={metricsInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ delay: 0.3, duration: 0.4, ease: 'easeOut' }}
          className="bg-emerald-100 border-2 border-emerald-300 rounded-xl p-6 space-y-3 shadow-lg"
        >
          <h4 className="font-bold text-lg text-gray-800">Proveedores activos</h4>
          <p className="text-4xl font-bold text-emerald-600">
            {new Set(cleanedData.map((d) => d.Proveedor)).size}
          </p>
          <p className="text-gray-600">Fuentes de suministro</p>
        </motion.div>
      </motion.div>

      {/* Problemas Solucionados */}
      <motion.div
        ref={problemsRef}
        initial={{ opacity: 0, y: 20 }}
        animate={problemsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="bg-gray-50 border-2 border-gray-300 rounded-xl p-8 space-y-6 shadow-lg"
      >
        <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <span className="w-1 h-8 bg-gradient-to-b from-blue-600 to-cyan-400 rounded-full"></span>
          Problemas solucionados
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={problemsInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ delay: 0.1, duration: 0.4, ease: 'easeOut' }}
            className="bg-blue-50 border border-blue-300 rounded-lg p-4 space-y-2"
          >
            <h4 className="font-bold text-blue-700">Datos incompletos con valores faltantes</h4>
            <p className="text-gray-700">
              Implemente un proceso de limpieza de datos donde identifique y complete valores faltantes, asegurando que el inventario de Cañiupez esté 100% completo y listo para análisis.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={problemsInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
            transition={{ delay: 0.2, duration: 0.4, ease: 'easeOut' }}
            className="bg-cyan-50 border border-cyan-300 rounded-lg p-4 space-y-2"
          >
            <h4 className="font-bold text-cyan-700">Optimización de carga de datos</h4>
            <p className="text-gray-700">
              Se optimizó el proceso de carga de datos con formulas automáticas y logica eficiente, reduciendo tiempos de carga de datos de minutos a segundos.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={problemsInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ delay: 0.3, duration: 0.4, ease: 'easeOut' }}
            className="bg-emerald-50 border border-emerald-300 rounded-lg p-4 space-y-2"
          >
            <h4 className="font-bold text-emerald-700">Falta de consistencia en los datos</h4>
            <p className="text-gray-700">
              Se establecieron estándares de validación que garantizan la consistencia de formato y valores en todos los registros, eliminando discrepancias y errores de entrada.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={problemsInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
            transition={{ delay: 0.4, duration: 0.4, ease: 'easeOut' }}
            className="bg-purple-50 border border-purple-300 rounded-lg p-4 space-y-2"
          >
            <h4 className="font-bold text-purple-700">Información clara con fácil acceso</h4>
            <p className="text-gray-700">
              Se crearon visualizaciones interactivas y dashboards que presentan la información de manera clara y accesible, facilitando la toma de decisiones informadas sobre el inventario.
            </p>
          </motion.div>
        </div>
      </motion.div>
    </>
  )
}
