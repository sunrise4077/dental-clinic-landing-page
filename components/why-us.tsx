import { HeartPulse, UserCheck, Microscope, Wallet } from "lucide-react"
import type { LucideIcon } from "lucide-react"

type Advantage = {
  icon: LucideIcon
  title: string
  description: string
}

const advantages: Advantage[] = [
  {
    icon: HeartPulse,
    title: "Лечение без боли",
    description: "Современная анестезия и бережные протоколы — комфорт на каждом этапе приёма.",
  },
  {
    icon: UserCheck,
    title: "Опытные врачи",
    description: "Специалисты с профильным образованием и регулярным повышением квалификации.",
  },
  {
    icon: Microscope,
    title: "Точная диагностика",
    description: "3D-томография и лечение под микроскопом для предсказуемого результата.",
  },
  {
    icon: Wallet,
    title: "Честные цены",
    description: "Прозрачная смета до начала лечения и удобная рассрочка без переплат.",
  },
]

export function WhyUs() {
  return (
    <section id="why-us" className="scroll-mt-16 bg-secondary/40 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">Почему выбирают нас</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground text-balance md:text-4xl">
            Заботимся о результате и вашем комфорте
          </h2>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map((item) => (
            <div key={item.title} className="flex flex-col items-start gap-4 rounded-2xl bg-card p-6 shadow-sm">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <item.icon className="h-6 w-6" />
              </span>
              <h3 className="font-display text-lg font-semibold text-foreground">{item.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
