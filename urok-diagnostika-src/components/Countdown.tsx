'use client'
import { useEffect, useState } from 'react'

const DURATION_MS = 6 * 60 * 60 * 1000
const DEADLINE_KEY = 'matrius:urok-diagnostika:deadline'

function getDeadline() {
  const deadline = Date.now() + DURATION_MS

  try {
    const savedDeadline = Number(localStorage.getItem(DEADLINE_KEY))
    if (Number.isFinite(savedDeadline) && savedDeadline > 0) return savedDeadline
    localStorage.setItem(DEADLINE_KEY, String(deadline))
  } catch {
    // В браузере с заблокированным хранилищем отсчёт работает до закрытия страницы.
  }

  return deadline
}

function left(deadline: number) {
  const sec = Math.max(0, Math.ceil((deadline - Date.now()) / 1000))
  return {
    hours: Math.floor(sec / 3600),
    minutes: Math.floor((sec % 3600) / 60),
    seconds: sec % 60,
  }
}

function plural(n: number, forms: [string, string, string]) {
  const a = n % 100
  const b = n % 10
  if (a >= 11 && a <= 14) return forms[2]
  if (b === 1) return forms[0]
  if (b >= 2 && b <= 4) return forms[1]
  return forms[2]
}

function Group({ value, label, pad }: { value: number; label: string; pad: boolean }) {
  const digits = (pad ? String(value).padStart(2, '0') : String(value)).split('')
  return (
    <div className="flex flex-col items-center">
      <div className="flex gap-[2px]">
        {digits.map((d, i) => (
          <span
            key={i}
            className="flex h-[34px] w-[22px] items-center justify-center rounded-[4px] bg-orange text-[24px] font-medium tabular-nums leading-none text-white md:h-[40px] md:w-[26px] md:text-[28px]"
          >
            {d}
          </span>
        ))}
      </div>
      <span className="mt-1 text-[11px] text-ink md:text-[12px]">{label}</span>
    </div>
  )
}

export function Countdown() {
  const [t, setT] = useState<ReturnType<typeof left> | null>(null)
  useEffect(() => {
    const deadline = getDeadline()
    setT(left(deadline))
    if (Date.now() >= deadline) return

    const id = setInterval(() => {
      setT(left(deadline))
      if (Date.now() >= deadline) clearInterval(id)
    }, 1000)
    return () => clearInterval(id)
  }, [])
  // до гидрации — пустое место той же высоты, чтобы сервер не отдал время сборки
  if (!t) return <div className="h-[52px] md:h-[60px]" aria-hidden />
  return (
    <div className="flex items-start justify-center gap-2.5 md:gap-3">
      <Group value={t.hours} label={plural(t.hours, ['час', 'часа', 'часов'])} pad />
      <Group value={t.minutes} label={plural(t.minutes, ['минута', 'минуты', 'минут'])} pad />
      <Group value={t.seconds} label={plural(t.seconds, ['секунда', 'секунды', 'секунд'])} pad />
    </div>
  )
}
