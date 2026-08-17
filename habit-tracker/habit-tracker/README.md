# Habit Tracker

A small React app for tracking daily habits: add a habit, check it off day by
day, and see your current streak. Data is persisted to `localStorage`, so it
survives page reloads without a backend.

## Features

- Add and delete habits
- Toggle completion for any of the last 7 days
- Automatic streak calculation (a streak stays alive until a day is missed;
  today doesn't have to be checked off yet for the streak to still count)
- No backend required — state lives in `localStorage`

## Getting started

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — start the Vite dev server
- `npm run build` — production build
- `npm run test` — run the Vitest suite
- `npm run lint` — run oxlint

## Project structure

```
src/
  components/   HabitForm, HabitList, HabitItem, WeekGrid
  hooks/        useLocalStorage
  utils/        date helpers, streak calculation (pure functions, unit tested)
  App.jsx       wires state + components together
```
