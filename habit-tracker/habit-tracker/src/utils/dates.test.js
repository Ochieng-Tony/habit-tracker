import { describe, it, expect } from 'vitest'
import { toDateKey, lastNDateKeys } from './dates'

describe('toDateKey', () => {
  it('formats a date as YYYY-MM-DD', () => {
    expect(toDateKey(new Date(2026, 0, 5))).toBe('2026-01-05')
  })
})

describe('lastNDateKeys', () => {
  it('returns count keys ending on the given date, oldest first', () => {
    const keys = lastNDateKeys(3, new Date(2026, 0, 10))
    expect(keys).toEqual(['2026-01-08', '2026-01-09', '2026-01-10'])
  })
})
