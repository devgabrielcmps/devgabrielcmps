import { useEffect, useState } from "react"

const STORAGE_KEY = "oferta-deadline"
const DURATION_MS = 24 * 60 * 60 * 1000

function getDeadline() {
  if (typeof window === "undefined") return Date.now() + DURATION_MS

  const stored = window.localStorage.getItem(STORAGE_KEY)
  const now = Date.now()

  if (stored) {
    const deadline = Number(stored)
    if (deadline > now) return deadline
  }

  const deadline = now + DURATION_MS
  window.localStorage.setItem(STORAGE_KEY, String(deadline))
  return deadline
}

export function useCountdown() {
  const [deadline] = useState(getDeadline)
  const [remaining, setRemaining] = useState(() => Math.max(deadline - Date.now(), 0))

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRemaining(Math.max(deadline - Date.now(), 0))
    }, 1000)
    return () => window.clearInterval(interval)
  }, [deadline])

  const totalSeconds = Math.floor(remaining / 1000)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  return {
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
    isOver: remaining <= 0,
  }
}
