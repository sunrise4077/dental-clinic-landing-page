import { HeartPulse, Smile, Baby, Sparkles } from "lucide-react"

const desires = [
  {
    icon: HeartPulse,
    want: "«Хочу лечить зубы без боли и страха»",
    answer:
      "Современная анестезия и бережные врачи. Мы всё объясняем заранее — вы контролируете каждый шаг.",
  },
  {
    icon: Smile,
    want: "«Хочу красивую и ровную улыбку»",
    answer:
      "Эстетическая реставрация, отбеливание и ортодонтия — подберём решение под ваш случай и бюджет.",
  },
  {
    icon: Baby,
    want: "«Хочу, чтобы ребёнок не боялся стоматолога»",
    answer:
      "Детские врачи умеют находить общий язык. Первый визит — знакомство в игровой форме, без слёз.",
  },
  {
    icon: Sparkles,
    want: "«Хочу решить всё за один визит»",
    answer:
      "Цифровая диагностика и своя зуботехническая лаборатория позволяют сократить число посещений.",
  },
]

export function Audience() {
  return (
    <section id="audience" className="scroll-mt-16 bg-secondary/40 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-primary">
            Понимаем вас
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground text-balance md:text-4xl">
            Знаем, чего вы ждёте от стоматологии
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
            Приходят с разными запросами — но желания у всех похожи. Вот как мы закрываем каждое из них.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {desires.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.want}
                className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-8"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" />
                  </span>
                  <p className="font-display text-lg font-semibold text-foreground text-balance">
                    {item.want}
                  </p>
                </div>
                <p className="leading-relaxed text-muted-foreground text-pretty">{item.answer}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
