import { toDateKey } from './dates'

// Computes the current consecutive-day streak ending today (or yesterday,
// so a streak isn't broken just because today hasn't been checked off yet).
export function computeCurrentStreak(completedDateKeys, from = new Date()) {
  const completed = new Set(completedDateKeys)
  const cursor = new Date(from)

  if (!completed.has(toDateKey(cursor))) {
    // Today not done yet — see if yesterday keeps the streak alive.
    cursor.setDate(cursor.getDate() - 1)
    if (!completed.has(toDateKey(cursor))) {
      return 0
    }
  }

  let streak = 0
  while (completed.has(toDateKey(cursor))) {
    streak += 1
    cursor.setDate(cursor.getDate() - 1)
  }
  return streak
}
