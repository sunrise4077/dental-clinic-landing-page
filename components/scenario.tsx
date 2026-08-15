import { PhoneCall, ClipboardList, Activity, Smile } from "lucide-react"

const steps = [
  {
    icon: PhoneCall,
    title: "Заявка и звонок",
    description: "Оставляете заявку — администратор перезванивает за 15 минут и подбирает удобное время.",
  },
  {
    icon: ClipboardList,
    title: "Диагностика",
    description: "Осмотр, 3D-снимок и честный план лечения с прозрачной стоимостью — без навязывания.",
  },
  {
    icon: Activity,
    title: "Лечение",
    description: "Проводим процедуры бережно и безболезненно, сопровождая вас на каждом этапе.",
  },
  {
    icon: Smile,
    title: "Результат и уход",
    description: "Выдаём гарантию, подбираем средства ухода и напоминаем о профилактических визитах.",
  },
]

export function Scenario() {
  return (
    <section id="scenario" className="scroll-mt-16 bg-secondary/40 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-primary">Сценарий</span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground text-balance md:text-4xl">
            Как проходит визит — шаг за шагом
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
            Понятный путь от первого звонка до здоровой улыбки. Никаких сюрпризов и скрытых доплат.
          </p>
        </div>

        <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <li
                key={step.title}
                className="relative flex flex-col gap-4 rounded-2xl border border-border bg-card p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="font-display text-4xl font-bold text-primary/15">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
                  {step.description}
                </p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
