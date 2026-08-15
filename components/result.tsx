import { Stethoscope, Crown, Sparkles, Syringe, Check } from "lucide-react"
import type { LucideIcon } from "lucide-react"

const outcomes = [
  "Здоровые зубы без боли и воспалений",
  "Ровная, белоснежная и естественная улыбка",
  "Уверенность в себе на фото и в общении",
  "Гарантия на лечение и понятный план на будущее",
]

const directions: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: Stethoscope,
    title: "Лечение",
    description: "Безболезненное лечение кариеса и каналов под микроскопом.",
  },
  {
    icon: Crown,
    title: "Протезирование",
    description: "Коронки, виниры и мосты, неотличимые от природных зубов.",
  },
  {
    icon: Sparkles,
    title: "Гигиена",
    description: "Чистка Air Flow, удаление камня и отбеливание эмали.",
  },
  {
    icon: Syringe,
    title: "Имплантация",
    description: "Импланты премиальных систем с цифровым планированием.",
  },
]

export function Result() {
  return (
    <section id="result" className="scroll-mt-16 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <span className="text-sm font-semibold uppercase tracking-wide text-primary">
              Результат
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground text-balance md:text-4xl">
              Что вы получите после лечения
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground text-pretty">
              Мы работаем не ради процедур, а ради результата, с которым вам будет комфортно жить
              долгие годы.
            </p>
            <ul className="flex flex-col gap-4">
              {outcomes.map((outcome) => (
                <li key={outcome} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Check className="h-4 w-4" />
                  </span>
                  <span className="leading-relaxed text-foreground">{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {directions.map((item) => {
              const Icon = item.icon
              return (
                <article
                  key={item.title}
                  className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-foreground">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
