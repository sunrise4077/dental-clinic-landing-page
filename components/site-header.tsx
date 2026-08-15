"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone } from "lucide-react"

const navLinks = [
  { label: "Результат", href: "#result" },
  { label: "Как проходит", href: "#scenario" },
  { label: "Цены", href: "#pricing" },
  { label: "Отзывы", href: "#reviews" },
  { label: "Вопросы", href: "#faq" },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
        <a href="#" className="flex items-center gap-2" aria-label="Дентал Про — на главную">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <ToothMark className="h-5 w-5" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-foreground">
            Дентал<span className="text-primary">Про</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Основная навигация">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <a
            href="tel:+74951234567"
            className="flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-primary"
          >
            <Phone className="h-4 w-4 text-primary" />
            +7 (495) 123-45-67
          </a>
          <Button nativeButton={false} render={<a href="#appointment" />}>
            Записаться
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-foreground md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Закрыть меню" : "Открыть меню"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border/70 bg-background md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4" aria-label="Мобильная навигация">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-base font-medium text-foreground transition-colors hover:bg-accent hover:text-primary"
              >
                {link.label}
              </a>
            ))}
            <Button
              className="mt-2"
              nativeButton={false}
              render={<a href="#appointment" onClick={() => setOpen(false)} />}
            >
              Записаться на приём
            </Button>
          </nav>
        </div>
      )}
    </header>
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
