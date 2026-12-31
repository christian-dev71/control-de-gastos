import { soles } from '../finanzas'
import Icon from './Icon'

const estilos = {
  'Saldo disponible': ['wallet', 'bg-white/15 text-teal-200'],
  Ingresos: ['down', 'bg-emerald-50 text-emerald-700'],
  Gastos: ['up', 'bg-rose-50 text-rose-600'],
} as const

interface BalanceCardProps {
  title: keyof typeof estilos
  amount: number
}

export default function BalanceCard({ title, amount }: BalanceCardProps) {
  const [icono, color] = estilos[title]
  const saldo = icono === 'wallet'
  return (
    <article className={saldo ? 'panel saldo' : 'panel'}>
      <h3 className="flex items-center gap-2 text-sm font-medium">
        <span className={'rounded-xl p-2 ' + color}><Icon name={icono} /></span>
        {title}
      </h3>
      <p className="mt-4 text-3xl font-bold tracking-tight wrap-anywhere">{soles(amount)}</p>
    </article>
  )
}
