export const categorias = {
  Gasto: ['Comida', 'Transporte', 'Estudios', 'Vivienda', 'Salud', 'Ocio', 'Otros'],
  Ingreso: ['Sueldo', 'Trabajo independiente', 'Ventas', 'Otros'],
} as const

export type Tipo = keyof typeof categorias

export interface Movimiento {
  id: string
  tipo: Tipo
  descripcion: string
  categoria: string
  fecha: string
  centimos: number
}
