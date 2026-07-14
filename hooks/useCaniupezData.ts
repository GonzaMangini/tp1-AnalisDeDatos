import { useState, useEffect } from 'react'

export interface CaniupezRow {
  Lote: string
  Producto: string
  Calibre: string
  Unidad: string
  Fecha_Produccion: string
  Fecha_Vencimiento: string
  Cantidad_x_Plato: string | number
  Proveedor: string
  Precio_x_Caja: string
  Stock_Minimo: string | number
}

export function useCaniupezData() {
  const [rawData, setRawData] = useState<CaniupezRow[]>([])
  const [cleanedData, setCleanedData] = useState<CaniupezRow[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      try {
        // Load raw data (sin completar)
        const rawResponse = await fetch('/caniupez-raw.csv')
        const rawCsv = await rawResponse.text()
        const rawRows = parseCSV(rawCsv)
        setRawData(rawRows)

        // Load cleaned data (completado)
        const cleanedResponse = await fetch('/caniupez-cleaned.csv')
        const cleanedCsv = await cleanedResponse.text()
        const cleanedRows = parseCSV(cleanedCsv)
        setCleanedData(cleanedRows)
      } catch (error) {
        console.error('Error loading Cañiupez data:', error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  const parseCSV = (csv: string): CaniupezRow[] => {
    const lines = csv.trim().split('\n')
    const headers = lines[0].split(',').map((h) => h.trim())
    
    return lines.slice(1).map((line) => {
      const values = line.split(',').map((v) => v.trim())
      const obj: any = {}
      
      headers.forEach((header, index) => {
        obj[header] = values[index] || ''
      })
      
      return obj as CaniupezRow
    })
  }

  return { rawData, cleanedData, loading }
}
