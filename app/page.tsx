import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { Audience } from "@/components/audience"
import { Result } from "@/components/result"
import { AppointmentForm } from "@/components/appointment-form"
import { Scenario } from "@/components/scenario"
import { WhyUs } from "@/components/why-us"
import { Pricing } from "@/components/pricing"
import { Testimonials } from "@/components/testimonials"
import { Faq } from "@/components/faq"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        {/* 1. Главный экран */}
        <Hero />
        {/* 2. Об аудитории (желания) */}
        <Audience />
        {/* 3. Результат */}
        <Result />
        {/* 4. Призыв (форма захвата) */}
        <AppointmentForm />
        {/* 5. Сценарий */}
        <Scenario />
        {/* 6. Преимущества */}
        <WhyUs />
        {/* 7. Цены / расписание / локация */}
        <Pricing />
        {/* 8. Соц. доказательства */}
        <Testimonials />
        {/* 9. Частые вопросы */}
        <Faq />
        {/* 10. Финальный призыв */}
        <AppointmentForm
          id="final-cta"
          eyebrow="Запись на приём"
          title="Готовы начать путь к здоровой улыбке?"
          description="Не откладывайте заботу о зубах на потом. Запишитесь сейчас — первичная консультация бесплатна, а администратор перезвонит в течение 15 минут."
          benefits={[
            "Бесплатная консультация и план лечения",
            "Гарантия на все виды работ",
            "Удобное время — включая выходные",
          ]}
        />
      </main>
      <SiteFooter />
    </div>
  )
}
