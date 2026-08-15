"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    question: "Это правда не больно?",
    answer:
      "Да. Мы используем современную анестезию и аппликационный гель перед уколом, поэтому большинство процедур проходит абсолютно комфортно. О каждом действии предупреждаем заранее.",
  },
  {
    question: "Сколько стоит лечение?",
    answer:
      "Стоимость зависит от объёма работ. На первичной консультации врач составляет детальный план с точными ценами, и вы принимаете решение без спешки. Первичная консультация бесплатна.",
  },
  {
    question: "Можно ли записать ребёнка?",
    answer:
      "Конечно. У нас есть детские стоматологи, которые находят подход к маленьким пациентам. Первый визит проходит в игровой форме, чтобы ребёнок не боялся.",
  },
  {
    question: "Даёте ли вы гарантию?",
    answer:
      "Да, на все виды лечения и протезирования предоставляется официальная гарантия. Условия фиксируем в договоре и медицинской карте.",
  },
  {
    question: "Как быстро можно попасть на приём?",
    answer:
      "Обычно свободные окна есть уже на текущий или следующий день. Оставьте заявку — администратор перезвонит в течение 15 минут и подберёт удобное время.",
  },
]

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="scroll-mt-16 bg-secondary/40 py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-primary">
            Частые вопросы
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground text-balance md:text-4xl">
            Отвечаем на то, что волнует
          </h2>
        </div>

        <div className="mt-12 flex flex-col gap-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div key={faq.question} className="rounded-2xl border border-border bg-card">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-base font-semibold text-foreground md:text-lg">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-primary transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 leading-relaxed text-muted-foreground text-pretty">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
