import Icon from './Icon'

export default function Header({ agregar }: { agregar: () => void }) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="contenedor flex items-center justify-between gap-2 py-5">
        <h1 className="flex items-center gap-2 text-lg font-bold tracking-tight sm:text-2xl">
          <span className="rounded-xl bg-teal-600 p-2 text-white"><Icon name="wallet" size={24} /></span>
          Mis Finanzas
        </h1>
        <button className="principal" onClick={agregar}>
          <Icon name="plus" /> Nuevo<span className="hidden sm:inline">movimiento</span>
        </button>
      </div>
    </header>
  )
}
