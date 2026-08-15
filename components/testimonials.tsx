import { Star, Quote } from "lucide-react"

type Review = {
  name: string
  detail: string
  avatar: string
  text: string
}

const reviews: Review[] = [
  {
    name: "Анна Кузнецова",
    detail: "Лечение и гигиена",
    avatar: "/images/patient-1.png",
    text: "Впервые лечила зубы совершенно без страха. Врач всё подробно объяснил, было абсолютно не больно. Теперь вся семья ходит только сюда.",
  },
  {
    name: "Дмитрий Соколов",
    detail: "Имплантация",
    avatar: "/images/patient-2.png",
    text: "Поставил два импланта — результат превзошёл ожидания. Всё чётко по срокам, честная смета без скрытых доплат. Рекомендую!",
  },
  {
    name: "Игорь Петров",
    detail: "Протезирование",
    avatar: "/images/patient-3.png",
    text: "Сделали коронки, которые не отличить от родных зубов. Внимательное отношение и аккуратная работа. Огромное спасибо команде клиники.",
  },
]

export function Testimonials() {
  return (
    <section id="reviews" className="scroll-mt-16 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">Отзывы</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground text-balance md:text-4xl">
            Что говорят наши пациенты
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {reviews.map((review) => (
            <figure
              key={review.name}
              className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 shadow-sm"
            >
              <Quote className="h-8 w-8 text-primary/30" aria-hidden="true" />
              <div className="flex gap-0.5" aria-label="Оценка 5 из 5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <blockquote className="flex-1 text-sm leading-relaxed text-foreground">
                {review.text}
              </blockquote>
              <figcaption className="flex items-center gap-3 border-t border-border pt-4">
                <img
                  src={review.avatar || "/placeholder.svg"}
                  alt={`Фото пациента ${review.name}`}
                  className="h-11 w-11 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-semibold text-foreground">{review.name}</p>
                  <p className="text-xs text-muted-foreground">{review.detail}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
