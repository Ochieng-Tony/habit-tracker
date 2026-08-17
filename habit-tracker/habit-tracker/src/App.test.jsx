import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App'

beforeEach(() => {
  window.localStorage.clear()
})

describe('App', () => {
  it('shows an empty state with no habits', () => {
    render(<App />)
    expect(screen.getByText(/no habits yet/i)).toBeInTheDocument()
  })

  it('adds a new habit from the form', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByLabelText(/new habit/i), 'Read 10 pages')
    await user.click(screen.getByRole('button', { name: /add habit/i }))

    expect(screen.getByRole('heading', { name: 'Read 10 pages' })).toBeInTheDocument()
    expect(screen.queryByText(/no habits yet/i)).not.toBeInTheDocument()
  })

  it('does not add a habit with a blank name', async () => {
    const user = userEvent.setup()
    render(<App />)

    expect(screen.getByRole('button', { name: /add habit/i })).toBeDisabled()
    await user.type(screen.getByLabelText(/new habit/i), '   ')
    expect(screen.getByRole('button', { name: /add habit/i })).toBeDisabled()
  })

  it('marks today as done and shows a 1-day streak', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByLabelText(/new habit/i), 'Stretch')
    await user.click(screen.getByRole('button', { name: /add habit/i }))

    const item = screen.getByRole('heading', { name: 'Stretch' }).closest('li')
    const todayButton = within(item).getAllByRole('button', { pressed: false }).at(-1)
    await user.click(todayButton)

    expect(within(item).getByText(/🔥 1 day/)).toBeInTheDocument()
  })

  it('removes a habit', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByLabelText(/new habit/i), 'Meditate')
    await user.click(screen.getByRole('button', { name: /add habit/i }))
    await user.click(screen.getByRole('button', { name: /delete habit: meditate/i }))

    expect(screen.queryByRole('heading', { name: 'Meditate' })).not.toBeInTheDocument()
    expect(screen.getByText(/no habits yet/i)).toBeInTheDocument()
  })
})
