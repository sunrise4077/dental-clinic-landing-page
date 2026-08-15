import { Button } from "@/components/ui/button"
import { ShieldCheck, Star, CalendarCheck } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-secondary/60 to-background" />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-2">
        <div className="flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
            <ShieldCheck className="h-4 w-4" />
            Более 15 лет заботимся о ваших улыбках
          </span>

          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-foreground text-balance md:text-5xl lg:text-6xl">
            Здоровая улыбка без страха и боли
          </h1>

          <p className="max-w-md text-lg leading-relaxed text-muted-foreground text-pretty">
            Современная стоматология с индивидуальным подходом. Безболезненное лечение,
            цифровая диагностика и врачи, которым можно доверять.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              className="text-base"
              nativeButton={false}
              render={<a href="#appointment" />}
            >
              Записаться на приём
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-base"
              nativeButton={false}
              render={<a href="#result" />}
            >
              Что вы получите
            </Button>
          </div>

          <dl className="mt-4 grid w-full max-w-md grid-cols-3 gap-4 border-t border-border pt-6">
            <div>
              <dt className="text-2xl font-bold text-foreground">15+</dt>
              <dd className="text-sm text-muted-foreground">лет опыта</dd>
            </div>
            <div>
              <dt className="text-2xl font-bold text-foreground">20k+</dt>
              <dd className="text-sm text-muted-foreground">пациентов</dd>
            </div>
            <div>
              <dt className="text-2xl font-bold text-foreground">4.9</dt>
              <dd className="text-sm text-muted-foreground">рейтинг клиники</dd>
            </div>
          </dl>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-3xl border border-border shadow-xl shadow-primary/5">
            <img
              src="/images/hero-clinic.png"
              alt="Врач-стоматолог в современном светлом кабинете клиники"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-lg">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
              <CalendarCheck className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-foreground">Запись сегодня</p>
              <p className="text-xs text-muted-foreground">Свободные окна с 9:00</p>
            </div>
          </div>

          <div className="absolute -right-2 top-6 hidden items-center gap-2 rounded-2xl border border-border bg-card px-4 py-3 shadow-lg sm:flex">
            <Star className="h-5 w-5 fill-primary text-primary" />
            <p className="text-sm font-semibold text-foreground">4.9 / 5 отзывов</p>
          </div>
        </div>
      </div>
    </section>
  )
}
