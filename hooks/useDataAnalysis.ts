import { useState, useEffect } from 'react'

export interface DataRow {
  ID: string
  Producto: string
  Cantidad: number
  Stock_Minimo: number
  Stock_Actual: number
  Fecha_Entrada: string
  Fecha_Vencimiento: string
  Precio_Unitario: number
  Vendido: number
}

export interface CleanedDataRow extends DataRow {
  Duplicado?: boolean
  DatosIncompletos?: boolean
}

export interface AnalysisResult {
  rawData: DataRow[]
  cleanedData: CleanedDataRow[]
  productoMasVendido: { producto: string; vendido: number }
  fechaMasVencimiento: string
  productosStockBajo: number
  ventasPorProducto: { name: string; value: number }[]
  vencimientosPorFecha: { date: string; count: number }[]
  distribucionStock: { name: string; actual: number; minimo: number }[]
}

export function useDataAnalysis() {
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadAndAnalyzeData = async () => {
      try {
        const response = await fetch('/caniupez-data.csv')
        const csv = await response.text()

        // Parse CSV
        const lines = csv.trim().split('\n')
        const headers = lines[0].split(',')
        const rawData: DataRow[] = lines.slice(1).map((line) => {
          const values = line.split(',')
          const obj: any = {}
          headers.forEach((header, index) => {
            const value = values[index]?.trim()
            if (
              ['Cantidad', 'Stock_Minimo', 'Stock_Actual', 'Precio_Unitario', 'Vendido'].includes(header)
            ) {
              obj[header] = parseInt(value) || 0
            } else {
              obj[header] = value
            }
          })
          return obj as DataRow
        })

        // Analyze raw data
        const cleanedData: CleanedDataRow[] = rawData.map((row) => ({
          ...row,
          DatosIncompletos: !row.Stock_Actual || !row.Fecha_Vencimiento,
        }))

        // Detect duplicates
        const seen = new Set<string>()
        cleanedData.forEach((row) => {
          const key = `${row.Producto}-${row.Fecha_Entrada}`
          if (seen.has(key)) {
            row.Duplicado = true
          }
          seen.add(key)
        })

        // Remove duplicates for analysis
        const uniqueData = cleanedData.filter((row) => !row.Duplicado)

        // Producto más vendido
        const ventasPorProducto = uniqueData.reduce(
          (acc, row) => {
            const existing = acc.find((p) => p.name === row.Producto)
            if (existing) {
              existing.value += row.Vendido
            } else {
              acc.push({ name: row.Producto, value: row.Vendido })
            }
            return acc
          },
          [] as { name: string; value: number }[]
        )

        const productoMasVendido = ventasPorProducto.reduce((a, b) => (a.value > b.value ? a : b), {
          name: 'N/A',
          value: 0,
        })

        // Fecha con más vencimientos
        const vencimientosPorFecha = uniqueData.reduce(
          (acc, row) => {
            const existing = acc.find((p) => p.date === row.Fecha_Vencimiento)
            if (existing) {
              existing.count += 1
            } else {
              acc.push({ date: row.Fecha_Vencimiento, count: 1 })
            }
            return acc
          },
          [] as { date: string; count: number }[]
        )

        const fechaMasVencimiento = vencimientosPorFecha
          .sort((a, b) => b.count - a.count)
          .slice(0, 1)[0]?.date || 'N/A'

        // Productos con stock bajo
        const productosStockBajo = uniqueData.filter((row) => row.Stock_Actual < row.Stock_Minimo).length

        // Distribución de stock
        const distribucionStock = uniqueData.map((row) => ({
          name: row.Producto,
          actual: row.Stock_Actual,
          minimo: row.Stock_Minimo,
        }))

        setAnalysis({
          rawData,
          cleanedData,
          productoMasVendido: { producto: productoMasVendido.name, vendido: productoMasVendido.value },
          fechaMasVencimiento,
          productosStockBajo,
          ventasPorProducto,
          vencimientosPorFecha,
          distribucionStock,
        })
      } catch (error) {
        console.error('Error loading data:', error)
      } finally {
        setLoading(false)
      }
    }

    loadAndAnalyzeData()
  }, [])

  return { analysis, loading }
}
