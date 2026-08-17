import { formatWeekdayLabel, lastNDateKeys, todayKey } from '../utils/dates'

const DAYS_SHOWN = 7

export function WeekGrid({ completedDates, onToggleDay }) {
  const keys = lastNDateKeys(DAYS_SHOWN)
  const completed = new Set(completedDates)
  const today = todayKey()

  return (
    <div className="week-grid" role="group" aria-label="Last 7 days">
      {keys.map((key) => {
        const isDone = completed.has(key)
        const isToday = key === today
        return (
          <button
            key={key}
            type="button"
            className={`week-grid__day${isDone ? ' week-grid__day--done' : ''}${
              isToday ? ' week-grid__day--today' : ''
            }`}
            aria-pressed={isDone}
            onClick={() => onToggleDay(key)}
          >
            <span className="week-grid__weekday">{formatWeekdayLabel(key)}</span>
            <span className="week-grid__status">{isDone ? 'Done' : 'Not done'}</span>
          </button>
        )
      })}
    </div>
  )
}
