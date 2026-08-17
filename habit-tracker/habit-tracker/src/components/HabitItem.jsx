import { computeCurrentStreak } from '../utils/streak'
import { WeekGrid } from './WeekGrid'

export function HabitItem({ habit, onToggleDay, onRemove }) {
  const streak = computeCurrentStreak(habit.completedDates)

  return (
    <li className="habit-item">
      <div className="habit-item__header">
        <h3>{habit.name}</h3>
        <span className="habit-item__streak">
          {streak > 0 ? `🔥 ${streak} day${streak === 1 ? '' : 's'}` : 'No streak yet'}
        </span>
        <button
          type="button"
          className="habit-item__remove"
          aria-label={`Delete habit: ${habit.name}`}
          onClick={() => onRemove(habit.id)}
        >
          Delete
        </button>
      </div>
      <WeekGrid
        completedDates={habit.completedDates}
        onToggleDay={(dateKey) => onToggleDay(habit.id, dateKey)}
      />
    </li>
  )
}
