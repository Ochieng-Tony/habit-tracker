// Returns a YYYY-MM-DD key for a Date in local time (avoids UTC off-by-one).
export function toDateKey(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function todayKey() {
  return toDateKey(new Date())
}

// Returns an array of the last `count` date keys, oldest first, ending today.
export function lastNDateKeys(count, from = new Date()) {
  const keys = []
  for (let i = count - 1; i >= 0; i -= 1) {
    const d = new Date(from)
    d.setDate(d.getDate() - i)
    keys.push(toDateKey(d))
  }
  return keys
}

export function formatWeekdayLabel(dateKey) {
  const [year, month, day] = dateKey.split('-').map(Number)
  const date = new Date(year, month - 1, day)
  return date.toLocaleDateString(undefined, { weekday: 'short' })
}
