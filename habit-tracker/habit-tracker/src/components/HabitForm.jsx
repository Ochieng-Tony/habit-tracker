import { useId, useState } from 'react'

export function HabitForm({ onAdd }) {
  const [name, setName] = useState('')
  const inputId = useId()

  function handleSubmit(event) {
    event.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setName('')
  }

  return (
    <form className="habit-form" onSubmit={handleSubmit}>
      <label htmlFor={inputId}>New habit</label>
      <div className="habit-form__row">
        <input
          id={inputId}
          type="text"
          placeholder="e.g. Drink water"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        <button type="submit" disabled={!name.trim()}>
          Add habit
        </button>
      </div>
    </form>
  )
}
