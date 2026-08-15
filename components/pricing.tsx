import { Button } from "@/components/ui/button"
import { Check, Clock, MapPin } from "lucide-react"

const plans = [
  {
    name: "Консультация",
    price: "0 ₽",
    note: "первичный приём",
    features: ["Осмотр врача", "Составление плана лечения", "Ответы на все вопросы"],
    featured: false,
  },
  {
    name: "Гигиена и профилактика",
    price: "от 4 900 ₽",
    note: "комплексная чистка",
    features: ["Ультразвуковая чистка", "Air Flow", "Полировка и фторирование"],
    featured: true,
  },
  {
    name: "Лечение кариеса",
    price: "от 3 500 ₽",
    note: "за зуб",
    features: ["Анестезия включена", "Лечение под микроскопом", "Гарантия на работу"],
    featured: false,
  },
]

const schedule = [
  { days: "Пн — Пт", hours: "9:00 — 21:00" },
  { days: "Суббота", hours: "10:00 — 20:00" },
  { days: "Воскресенье", hours: "10:00 — 18:00" },
]

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-16 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-primary">
            Цены, расписание и локация
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground text-balance md:text-4xl">
            Прозрачные цены и удобный график
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
            Стоимость известна заранее — вы подписываете план лечения до начала процедур.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`flex flex-col gap-6 rounded-2xl border p-8 ${
                plan.featured
                  ? "border-primary bg-primary text-primary-foreground shadow-xl shadow-primary/20"
                  : "border-border bg-card"
              }`}
            >
              <div>
                <h3 className="font-display text-lg font-semibold">{plan.name}</h3>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-display text-3xl font-bold">{plan.price}</span>
                  <span
                    className={
                      plan.featured ? "text-sm text-primary-foreground/70" : "text-sm text-muted-foreground"
                    }
                  >
                    {plan.note}
                  </span>
                </div>
              </div>
              <ul className="flex flex-col gap-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm">
                    <Check
                      className={`h-4 w-4 shrink-0 ${
                        plan.featured ? "text-primary-foreground" : "text-primary"
                      }`}
                    />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                variant={plan.featured ? "secondary" : "outline"}
                className="mt-auto"
                nativeButton={false}
                render={<a href="#appointment" />}
              >
                Записаться
              </Button>
            </article>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Clock className="h-5 w-5" />
              </span>
              <h3 className="font-display text-lg font-semibold text-foreground">Режим работы</h3>
            </div>
            <ul className="flex flex-col divide-y divide-border">
              {schedule.map((row) => (
                <li key={row.days} className="flex items-center justify-between py-3">
                  <span className="text-muted-foreground">{row.days}</span>
                  <span className="font-medium text-foreground">{row.hours}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <MapPin className="h-5 w-5" />
              </span>
              <h3 className="font-display text-lg font-semibold text-foreground">Как нас найти</h3>
            </div>
            <p className="leading-relaxed text-muted-foreground text-pretty">
              г. Москва, ул. Пример, д. 12, этаж 2. В 5 минутах пешком от метро, есть парковка
              для пациентов.
            </p>
            <div className="overflow-hidden rounded-xl border border-border">
              <iframe
                title="Карта расположения клиники"
                src="https://www.openstreetmap.org/export/embed.html?bbox=37.615%2C55.749%2C37.635%2C55.759&layer=mapnik"
                className="h-56 w-full"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
