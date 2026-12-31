import { useState } from 'react'
import Header from './components/Header'
import BalanceCard from './components/BalanceCard'
import Formulario from './components/Formulario'
import Grafico from './components/Grafico'
import Icon from './components/Icon'
import type { Movimiento } from './types/movimiento'
import { hoy, leerDatos, mesEnTexto, resumen, soles } from './finanzas'

const clave = 'mis-finanzas:control-de-gastos:v1'

function cargar() {
  try {
    return leerDatos(localStorage.getItem(clave))
  } catch {
    return null
  }
}

export default function App() {
  const [datos, setDatos] = useState(cargar)
  const [mes, setMes] = useState('')
  // undefined indica formulario cerrado y null indica un nuevo movimiento.
  const [actual, setActual] = useState<Movimiento | null | undefined>(undefined)
  const [error, setError] = useState(false)
  const [pendiente, setPendiente] = useState<string | null>(null)
  const filas = datos ?? []
  const { visibles, saldo, ingresos, gastos, grupos } = resumen(filas, mes)
  const meses = [...new Set([hoy().slice(0, 7), mes, ...filas.map(m => m.fecha.slice(0, 7))])]
    .filter(Boolean).sort().reverse()

  function persistir(nuevos: Movimiento[]) {
    try {
      if (!datos || JSON.stringify(cargar()) !== JSON.stringify(datos)) {
        throw new Error('Los datos cambiaron en otra pestaña')
      }
      localStorage.setItem(clave, JSON.stringify(nuevos))
      setDatos(nuevos)
      setError(false)
      return true
    } catch {
      setError(true)
      return false
    }
  }

  function guardar(dato: Movimiento) {
    const nuevos = actual ? filas.map(m => m.id === dato.id ? dato : m) : [dato, ...filas]
    if (!persistir(nuevos)) return false
    if (mes) setMes(dato.fecha.slice(0, 7))
    setActual(undefined)
    return true
  }

  function eliminar(id: string) {
    if (persistir(filas.filter(m => m.id !== id))) setPendiente(null)
  }

  if (!datos) return <p role="alert" className="contenedor py-10">No se pudieron leer los movimientos. Revisa el almacenamiento del navegador y recarga la página. Se conservaron los datos originales.</p>

  return (
    <>
      <Header agregar={() => setActual(null)} />
      <main className="contenedor py-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl sm:text-3xl">Resumen financiero</h2>
          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium">
            <Icon name="calendar" size={17} />
            <select aria-label="Filtrar por mes" className="py-2.5" value={mes} onChange={e => setMes(e.target.value)}>
              <option value="">Todos los meses</option>
              {meses.map(m => <option key={m} value={m}>{mesEnTexto(m)}</option>)}
            </select>
          </div>
        </div>
        {error && <p role="alert" className="mb-4 text-rose-700">No se guardaron los cambios. Recarga la página y revisa el almacenamiento del navegador.</p>}
        <section className="grid gap-4 md:grid-cols-3">
          <BalanceCard title="Saldo disponible" amount={saldo} />
          <BalanceCard title="Ingresos" amount={ingresos} />
          <BalanceCard title="Gastos" amount={gastos} />
        </section>
        {mes && <p className="mt-4 text-sm text-slate-600">El saldo incluye todos los meses. Balance del mes seleccionado: {soles(ingresos - gastos)}</p>}
        <div className="mt-6 grid gap-5 lg:grid-cols-[1.8fr_1fr]">
          <section className="panel">
            <h2 className="flex items-center gap-3">Movimientos
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">{visibles.length}</span>
            </h2>
            {!visibles.length && (
              <div className="flex flex-col items-center gap-3 py-14 text-center">
                <span className="rounded-2xl bg-teal-50 p-4 text-teal-700"><Icon name="list" size={32} /></span>
                <h3 className="font-semibold">{mes ? 'Sin movimientos este mes' : 'Aún no tienes movimientos'}</h3>
                <button className="text-sm font-semibold text-teal-700 hover:underline"
                  onClick={() => mes ? setMes('') : setActual(null)}>
                  {mes ? 'Ver todos los meses' : '+ Registrar mi primer movimiento'}
                </button>
              </div>
            )}
            <ul className="mt-3 divide-y divide-slate-100">
              {visibles.map(m => (
                <li key={m.id} className="flex flex-wrap items-center gap-2 py-4">
                  <span className={'hidden rounded-xl p-2 sm:block ' + (m.tipo === 'Ingreso' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-600')}>
                    <Icon name={m.tipo === 'Ingreso' ? 'down' : 'up'} />
                  </span>
                  <div className="min-w-28 flex-1 wrap-anywhere">
                    <p className="font-semibold">{m.descripcion}</p>
                    <p className="text-xs text-slate-500">{m.categoria} · {m.fecha.split('-').reverse().join('/')}</p>
                  </div>
                  <strong className={m.tipo === 'Ingreso' ? 'text-emerald-700' : 'text-rose-600'}>
                    {m.tipo === 'Ingreso' ? '+' : '−'}{soles(m.centimos)}
                  </strong>
                  {pendiente === m.id ? (
                    <div className="flex w-full flex-wrap items-center justify-end gap-3 py-2 text-sm">
                      <span>¿Eliminar este movimiento?</span>
                      <button onClick={() => setPendiente(null)}>Cancelar</button>
                      <button className="rounded-lg bg-rose-700 px-3 py-2 text-white" onClick={() => eliminar(m.id)}>Sí, eliminar</button>
                    </div>
                  ) : <div className="ml-auto flex text-slate-500">
                    <button className="p-2 hover:text-teal-700" aria-label={'Editar ' + m.descripcion} onClick={() => setActual(m)}><Icon name="edit" size={17} /></button>
                    <button className="p-2 hover:text-rose-600" aria-label={'Eliminar ' + m.descripcion} onClick={() => setPendiente(m.id)}><Icon name="trash" size={17} /></button>
                  </div>}
                </li>
              ))}
            </ul>
          </section>
          <Grafico grupos={grupos} gastos={gastos} />
        </div>
      </main>
      {actual !== undefined && <Formulario actual={actual} cerrar={() => setActual(undefined)} guardar={guardar} />}
    </>
  )
}
