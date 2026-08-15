import { MapPin, Phone, Mail, Clock, Camera, MessageCircle, Send } from "lucide-react"

export function SiteFooter() {
  return (
    <footer id="contacts" className="scroll-mt-16 border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="grid gap-10 sm:grid-cols-2">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <ToothMark className="h-5 w-5" />
                </span>
                <span className="font-display text-lg font-bold tracking-tight text-foreground">
                  Дентал<span className="text-primary">Про</span>
                </span>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Современная стоматологическая клиника с заботой о каждом пациенте.
              </p>
              <div className="flex gap-3">
                <SocialLink href="#" label="Instagram" icon={Camera} />
                <SocialLink href="#" label="WhatsApp" icon={MessageCircle} />
                <SocialLink href="#" label="Telegram" icon={Send} />
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <h3 className="font-display text-base font-semibold text-foreground">Контакты</h3>
              <ul className="flex flex-col gap-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span>г. Москва, ул. Тверская, д. 12, офис 3</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-primary" />
                  <a href="tel:+74951234567" className="transition-colors hover:text-primary">
                    +7 (495) 123-45-67
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-primary" />
                  <a href="mailto:info@dentalpro.ru" className="transition-colors hover:text-primary">
                    info@dentalpro.ru
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span>Ежедневно с 9:00 до 21:00</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border shadow-sm">
            <iframe
              title="Карта расположения клиники ДенталПро"
              src="https://www.openstreetmap.org/export/embed.html?bbox=37.605%2C55.760%2C37.620%2C55.768&layer=mapnik&marker=55.764%2C37.612"
              className="h-64 w-full lg:h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} ДенталПро. Все права защищены.</p>
          <p>Лицензия № ЛО-77-01-000000</p>
        </div>
      </div>
    </footer>
  )
}

function SocialLink({
  href,
  label,
  icon: Icon,
}: {
  href: string
  label: string
  icon: React.ComponentType<{ className?: string }>
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:border-primary hover:text-primary"
    >
      <Icon className="h-5 w-5" />
    </a>
  )
}

function ToothMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3c-1.6 0-2.4.8-4 .8S5.2 3 4.2 4.2C3 5.6 3 7.8 3.6 10.4c.5 2.2.7 3.4 1 5.2.3 1.7.5 4.4 1.8 4.4 1.2 0 1.3-2 1.7-3.6.3-1.3.6-2.4 1.9-2.4s1.6 1.1 1.9 2.4c.4 1.6.5 3.6 1.7 3.6 1.3 0 1.5-2.7 1.8-4.4.3-1.8.5-3 1-5.2C21 7.8 21 5.6 19.8 4.2 18.8 3 17.4 3.8 16 3.8S13.6 3 12 3Z"
        fill="currentColor"
      />
    </svg>
  )
}
