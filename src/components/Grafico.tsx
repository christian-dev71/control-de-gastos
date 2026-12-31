import { soles, type resumen } from '../finanzas'

export default function Grafico({ grupos, gastos }: Pick<ReturnType<typeof resumen>, 'grupos' | 'gastos'>) {
  let acumulado = 0
  const segmentos = grupos.map(g => {
    const inicio = acumulado
    acumulado += g.valor
    return g.color + ' ' + inicio / gastos * 100 + '% ' + acumulado / gastos * 100 + '%'
  })

  return (
    <section className="panel">
      <h2>Gastos por categoría</h2>
      <div className="mx-auto my-7 grid size-48 place-items-center rounded-full bg-slate-100"
        style={{ backgroundImage: gastos ? 'conic-gradient(' + segmentos.join(',') + ')' : undefined }}>
        <div className="grid size-36 content-center rounded-full bg-white text-center">
          <span className="text-xs text-slate-500">Total de gastos</span>
          <strong className="mt-1 px-2 wrap-anywhere">{soles(gastos)}</strong>
        </div>
      </div>
      {!gastos && <p className="text-center text-sm text-slate-500">Aún no hay gastos en este periodo.</p>}
      {grupos.map(g => (
        <div key={g.nombre} className="flex items-center gap-2 py-2 text-sm">
          <span className="size-3 rounded-full" style={{ backgroundColor: g.color }} />
          {g.nombre}
          <span className="text-xs text-slate-500">{Math.round(g.valor / gastos * 100)}%</span>
          <strong className="ml-auto">{soles(g.valor)}</strong>
        </div>
      ))}
    </section>
  )
}
