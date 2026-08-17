import { HabitItem } from './HabitItem'

export function HabitList({ habits, onToggleDay, onRemove }) {
  if (habits.length === 0) {
    return <p className="habit-list__empty">No habits yet — add one above to get started.</p>
  }

  return (
    <ul className="habit-list">
      {habits.map((habit) => (
        <HabitItem key={habit.id} habit={habit} onToggleDay={onToggleDay} onRemove={onRemove} />
      ))}
    </ul>
  )
}
