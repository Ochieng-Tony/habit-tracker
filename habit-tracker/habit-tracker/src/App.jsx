import { useCallback } from 'react'
import './App.css'
import { HabitForm } from './components/HabitForm'
import { HabitList } from './components/HabitList'
import { useLocalStorage } from './hooks/useLocalStorage'

function createHabit(name) {
  return {
    id: crypto.randomUUID(),
    name,
    createdAt: new Date().toISOString(),
    completedDates: [],
  }
}

function App() {
  const [habits, setHabits] = useLocalStorage('habit-tracker:habits', [])

  const addHabit = useCallback(
    (name) => {
      setHabits((prev) => [...prev, createHabit(name)])
    },
    [setHabits],
  )

  const removeHabit = useCallback(
    (id) => {
      setHabits((prev) => prev.filter((habit) => habit.id !== id))
    },
    [setHabits],
  )

  const toggleDay = useCallback(
    (id, dateKey) => {
      setHabits((prev) =>
        prev.map((habit) => {
          if (habit.id !== id) return habit
          const isDone = habit.completedDates.includes(dateKey)
          const completedDates = isDone
            ? habit.completedDates.filter((key) => key !== dateKey)
            : [...habit.completedDates, dateKey]
          return { ...habit, completedDates }
        }),
      )
    },
    [setHabits],
  )

  return (
    <main className="app">
      <h1>Habit Tracker</h1>
      <HabitForm onAdd={addHabit} />
      <HabitList habits={habits} onToggleDay={toggleDay} onRemove={removeHabit} />
    </main>
  )
}

export default App
