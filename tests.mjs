import test from 'node:test'
import assert from 'node:assert/strict'
import { aCentimos, leerDatos, resumen, soles } from './src/finanzas.ts'

const datos = [
  { id: 'a', tipo: 'Ingreso', descripcion: 'Pago', categoria: 'Otros', fecha: '2026-01-05', centimos: 50000 },
  { id: 'b', tipo: 'Gasto', descripcion: 'Café', categoria: 'Comida', fecha: '2026-02-03', centimos: 650 },
  { id: 'c', tipo: 'Gasto', descripcion: 'Cena', categoria: 'Comida', fecha: '2026-02-12', centimos: 1350 },
]

test('Soles, céntimos y entradas inválidas', () => {
  assert.equal(aCentimos('20,5'), 2050)
  assert.equal(aCentimos('0.01'), 1)
  assert.match(soles(2050), /S\/\s*20\.50/)
  for (const valor of ['0','1.123','-5','1e9','']) assert.equal(aCentimos(valor), 0)
})

test('El filtro mantiene el saldo acumulado y agrupa solo gastos', () => {
  const r = resumen(datos, '2026-02')
  assert.equal(r.saldo, 48000)
  assert.equal(r.ingresos, 0)
  assert.equal(r.gastos, 2000)
  assert.equal(r.grupos[0].valor, 2000)
  assert.equal(r.visibles[0].id, 'c')
  assert.equal(resumen(datos, '').ingresos, 50000)
  assert.equal(resumen([], '').saldo, 0)
})

test('Lectura de datos guardados y rechazo de registros dañados', () => {
  assert.deepEqual(leerDatos(null), [])
  assert.deepEqual(leerDatos(JSON.stringify(datos)), datos)
  assert.throws(() => leerDatos('[{}]'))
  assert.throws(() => leerDatos('no es JSON'))
})
