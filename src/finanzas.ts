import { categorias, type Movimiento, type Tipo } from './types/movimiento.ts'

const formato = new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' })
export const soles = (centimos: number) => formato.format(centimos / 100)

export function hoy() {
  const ahora = new Date()
  return new Date(ahora.getTime() - ahora.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}

export function mesEnTexto(mes: string) {
  const texto = new Date(mes + '-01T12:00:00').toLocaleDateString('es-PE', {
    month: 'long', year: 'numeric',
  })
  return texto.charAt(0).toUpperCase() + texto.slice(1)
}

// Guardamos enteros para sumar sin errores de redondeo.
export function aCentimos(valor: string) {
  if (!/^\d{1,9}([.,]\d{1,2})?$/.test(valor)) return 0
  const [entero, decimal = ''] = valor.split(/[.,]/)
  return Number(entero) * 100 + Number(decimal.padEnd(2, '0'))
}

export function resumen(datos: Movimiento[], mes: string) {
  const visibles = datos.filter(m => m.fecha.startsWith(mes))
    .sort((a, b) => b.fecha.localeCompare(a.fecha))
  const total = (tipo: Tipo) => visibles.reduce((suma, m) =>
    m.tipo === tipo ? suma + m.centimos : suma, 0)
  const saldo = datos.reduce((suma, m) =>
    suma + (m.tipo === 'Ingreso' ? m.centimos : -m.centimos), 0)
  const grupos = categorias.Gasto.map((nombre, i) => ({
    nombre,
    color: ['#0d9488', '#6383ed', '#a87bec', '#f4ad43', '#f57489', '#42b8e2', '#94a3b8'][i],
    valor: visibles.reduce((suma, m) =>
      m.tipo === 'Gasto' && m.categoria === nombre ? suma + m.centimos : suma, 0),
  })).filter(g => g.valor > 0).sort((a, b) => b.valor - a.valor)
  return { visibles, saldo, ingresos: total('Ingreso'), gastos: total('Gasto'), grupos }
}

export function leerDatos(texto: string | null): Movimiento[] {
  const filas = JSON.parse(texto ?? '[]')
  if (!Array.isArray(filas) || !filas.every((m: Movimiento) =>
    m && typeof m.id === 'string' && typeof m.descripcion === 'string' &&
    (m.tipo === 'Gasto' || m.tipo === 'Ingreso') &&
    categorias[m.tipo].some(c => c === m.categoria) &&
    Number.isSafeInteger(m.centimos) && m.centimos > 0 &&
    typeof m.fecha === 'string' && /^\d{4}-\d\d-\d\d$/.test(m.fecha) &&
    Number.isFinite(Date.parse(m.fecha))
  ) || new Set(filas.map(m => m.id)).size !== filas.length) {
    throw new Error('Datos inválidos')
  }
  return filas
}
