import { useEffect, useRef, useState, type FormEvent } from 'react'
import { categorias, type Movimiento, type Tipo } from '../types/movimiento'
import { aCentimos, hoy } from '../finanzas'
import Icon from './Icon'

interface Props {
  actual: Movimiento | null
  cerrar: () => void
  guardar: (dato: Movimiento) => boolean
}

export default function Formulario({ actual, cerrar, guardar }: Props) {
  const modal = useRef<HTMLDialogElement>(null)
  const [tipo, setTipo] = useState<Tipo>(actual?.tipo ?? 'Gasto')
  const [error, setError] = useState('')

  useEffect(() => {
    modal.current?.showModal()
  }, [])

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    const datos = new FormData(evento.currentTarget)
    const descripcion = String(datos.get('descripcion')).trim()
    const centimos = aCentimos(String(datos.get('monto')).trim())
    if (!descripcion) return setError('Escribe una descripción.')
    if (!centimos) return setError('Ingresa un monto positivo de hasta 9 enteros y 2 decimales, sin separador de miles.')
    const exito = guardar({
      id: actual?.id ?? crypto.randomUUID(),
      tipo, descripcion, centimos,
      fecha: String(datos.get('fecha')),
      categoria: String(datos.get('categoria')),
    })
    if (!exito) setError('No se pudo guardar. Revisa el almacenamiento del navegador y recarga la página.')
  }

  return (
    <dialog ref={modal} aria-labelledby="titulo" onCancel={cerrar} className="m-auto w-[min(92%,450px)] rounded-3xl p-6 text-slate-900 backdrop:bg-slate-950/40">
      <form onSubmit={enviar} className="grid gap-5">
        <div className="flex items-center justify-between">
          <h2 id="titulo">{actual ? 'Editar' : 'Nuevo'} movimiento</h2>
          <button type="button" aria-label="Cerrar" onClick={cerrar}><Icon name="close" /></button>
        </div>
        <div className="flex rounded-xl bg-slate-100 p-1">
          {(['Gasto', 'Ingreso'] as const).map(t =>
            <button key={t} type="button" aria-pressed={tipo === t} onClick={() => setTipo(t)}
              className="flex-1 rounded-lg p-2 font-semibold aria-pressed:bg-white aria-pressed:text-teal-700 aria-pressed:shadow-sm">{t}</button>
          )}
        </div>
        <label>Descripción
          <input required name="descripcion" maxLength={80} placeholder={tipo === 'Gasto' ? 'Ej. Almuerzo' : 'Ej. Pago mensual'} defaultValue={actual?.descripcion} />
        </label>
        <label>Monto (S/)
          <input required name="monto" inputMode="decimal" placeholder="0.00"
            defaultValue={actual ? (actual.centimos / 100).toFixed(2) : ''} />
        </label>
        <label>Categoría
          <select key={tipo} name="categoria" defaultValue={actual?.tipo === tipo ? actual.categoria : undefined}>
            {categorias[tipo].map(c => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label>Fecha
          <input required type="date" name="fecha" min="0001-01-01" max="9999-12-31" defaultValue={actual?.fecha ?? hoy()} />
        </label>
        {error && <p role="alert" className="text-sm text-rose-700">{error}</p>}
        <button className="principal">{actual ? 'Guardar cambios' : 'Guardar movimiento'}</button>
      </form>
    </dialog>
  )
}
