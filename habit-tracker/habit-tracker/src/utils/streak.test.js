import { describe, it, expect } from 'vitest'
import { computeCurrentStreak } from './streak'
import { toDateKey } from './dates'

function daysAgoKey(n, from) {
  const d = new Date(from)
  d.setDate(d.getDate() - n)
  return toDateKey(d)
}

describe('computeCurrentStreak', () => {
  const today = new Date(2026, 0, 10)

  it('returns 0 when nothing is completed', () => {
    expect(computeCurrentStreak([], today)).toBe(0)
  })

  it('counts consecutive days ending today', () => {
    const completed = [daysAgoKey(0, today), daysAgoKey(1, today), daysAgoKey(2, today)]
    expect(computeCurrentStreak(completed, today)).toBe(3)
  })

  it('still counts the streak if today is not yet checked off', () => {
    const completed = [daysAgoKey(1, today), daysAgoKey(2, today)]
    expect(computeCurrentStreak(completed, today)).toBe(2)
  })

  it('resets to 0 if yesterday was missed and today is not done', () => {
    const completed = [daysAgoKey(2, today), daysAgoKey(3, today)]
    expect(computeCurrentStreak(completed, today)).toBe(0)
  })

  it('stops counting at the first gap', () => {
    const completed = [daysAgoKey(0, today), daysAgoKey(1, today), daysAgoKey(3, today)]
    expect(computeCurrentStreak(completed, today)).toBe(2)
  })
})
