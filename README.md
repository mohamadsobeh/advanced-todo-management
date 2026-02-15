# Advanced Todo Management Application

## Tech Stack
- React (with TypeScript)
- Vite
- Tailwind CSS
- shadcn/ui
- localStorage (client-side persistence)

---

## Features Implemented
- Add new task (title required, validation included)
- Toggle task completion (instant UI update)
- Delete task with confirmation dialog
- Filter tasks (All / Completed / Pending)
- Automatic persistence using localStorage
- Sorted by newest (createdAt descending)

---

## React Hooks Used
- useState (state management)
- useEffect (localStorage load & save)
- useMemo (derived data: filtering & counters)
- useCallback (memoized handlers)
- Custom Hook: `useTodos` (clean separation of business logic)

---

## Data Model
Each task includes:
- id
- title
- description (optional)
- completed
- createdAt

---

## How to Run
```bash
npm install
npm run dev
