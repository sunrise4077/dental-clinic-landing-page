"use client"

import { useState } from "react"
import type { FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { CheckCircle2, Clock, Phone, User } from "lucide-react"

type AppointmentFormProps = {
  id?: string
  eyebrow?: string
  title?: string
  description?: string
  benefits?: string[]
}

const DEFAULT_BENEFITS = [
  "Первичная консультация бесплатно",
  "Работаем ежедневно с 9:00 до 21:00",
  "Никакого спама — только по делу",
]

export function AppointmentForm({
  id = "appointment",
  eyebrow = "Форма записи",
  title = "Запишитесь на приём",
  description = "Оставьте заявку — администратор перезвонит в течение 15 минут, подберёт удобное время и ответит на все вопросы.",
  benefits = DEFAULT_BENEFITS,
}: AppointmentFormProps) {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id={id} className="scroll-mt-16 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid overflow-hidden rounded-3xl border border-border bg-card shadow-xl shadow-primary/5 lg:grid-cols-2">
          <div className="flex flex-col justify-center gap-6 bg-primary p-8 text-primary-foreground md:p-12">
            {eyebrow ? (
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-primary-foreground/15 px-4 py-1.5 text-sm font-medium">
                {eyebrow}
              </span>
            ) : null}
            <h2 className="font-display text-3xl font-bold tracking-tight text-balance md:text-4xl">
              {title}
            </h2>
            <p className="text-lg leading-relaxed text-primary-foreground/85 text-pretty">
              {description}
            </p>
            <ul className="flex flex-col gap-3 text-primary-foreground/90">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-8 md:p-12">
            {submitted ? (
              <div className="flex h-full min-h-64 flex-col items-center justify-center gap-4 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <CheckCircle2 className="h-8 w-8" />
                </span>
                <h3 className="font-display text-2xl font-semibold text-foreground">Заявка отправлена!</h3>
                <p className="max-w-sm text-muted-foreground">
                  Спасибо за доверие. Мы свяжемся с вами в ближайшее время, чтобы подтвердить запись.
                </p>
                <Button variant="outline" onClick={() => setSubmitted(false)}>
                  Отправить ещё одну
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
                <Field label="Ваше имя" htmlFor={`${id}-name`} icon={User}>
                  <input
                    id={`${id}-name`}
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Иван Иванов"
                    className="w-full rounded-xl border border-input bg-background py-3 pl-11 pr-4 text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </Field>

                <Field label="Телефон" htmlFor={`${id}-phone`} icon={Phone}>
                  <input
                    id={`${id}-phone`}
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="+7 (___) ___-__-__"
                    className="w-full rounded-xl border border-input bg-background py-3 pl-11 pr-4 text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </Field>

                <Field label="Удобное время" htmlFor={`${id}-time`} icon={Clock}>
                  <select
                    id={`${id}-time`}
                    name="time"
                    required
                    defaultValue=""
                    className="w-full appearance-none rounded-xl border border-input bg-background py-3 pl-11 pr-4 text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                  >
                    <option value="" disabled>
                      Выберите время
                    </option>
                    <option value="morning">Утро (9:00 – 12:00)</option>
                    <option value="day">День (12:00 – 16:00)</option>
                    <option value="evening">Вечер (16:00 – 21:00)</option>
                  </select>
                </Field>

                <Button type="submit" size="lg" className="mt-2 text-base">
                  Записаться на приём
                </Button>
                <p className="text-center text-xs text-muted-foreground text-pretty">
                  Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  htmlFor,
  icon: Icon,
  children,
}: {
  label: string
  htmlFor: string
  icon: React.ComponentType<{ className?: string }>
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="text-sm font-medium text-foreground">
        {label}
      </label>
      <div className="relative">
        <Icon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
        {children}
      </div>
    </div>
  )
}
