import { useState, type FormEvent } from 'react'
import { celebrate } from './confetti'
import { useTasks } from './tasks'

export default function App() {
  const { tasks, saveFailed, addTask, toggleTask, deleteTask } = useTasks()
  const [title, setTitle] = useState('')
  const openCount = tasks.filter((task) => !task.done).length

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) return
    addTask(trimmed)
    celebrate()
    setTitle('')
  }

  return (
    <main className="mx-auto max-w-xl px-4 py-8 sm:py-14">
      <header className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">המשימות שלי</h1>
        <p className="mt-1 text-slate-500" aria-live="polite">
          {tasks.length === 0
            ? 'עוד אין משימות'
            : openCount === 0
              ? 'הכול בוצע 🎉'
              : openCount === 1
                ? 'נשארה משימה אחת'
                : `נשארו ${openCount} משימות`}
        </p>
      </header>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          aria-label="משימה חדשה"
          placeholder="מה צריך לעשות?"
          maxLength={200}
          enterKeyHint="done"
          className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-base shadow-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
        />
        <button
          type="submit"
          disabled={!title.trim()}
          className="shrink-0 rounded-xl bg-indigo-600 px-5 py-3 font-medium text-white shadow-sm hover:bg-indigo-700 focus-visible:ring-2 focus-visible:ring-indigo-300 disabled:opacity-40"
        >
          הוספה
        </button>
      </form>

      {saveFailed && (
        <p role="alert" className="mt-3 text-sm text-red-600">
          הדפדפן לא מאפשר לשמור. המשימות יימחקו בסגירת הדף.
        </p>
      )}

      {tasks.length === 0 ? (
        <p className="mt-6 rounded-xl border border-dashed border-slate-300 py-10 text-center text-slate-500">
          הוסיפו את המשימה הראשונה למעלה
        </p>
      ) : (
        <ul className="mt-6 space-y-2">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white ps-4 pe-2 shadow-sm"
            >
              <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 py-3">
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggleTask(task.id)}
                  className="size-5 shrink-0 accent-indigo-600"
                />
                <span
                  className={`min-w-0 flex-1 wrap-anywhere ${task.done ? 'text-slate-400 line-through' : ''}`}
                >
                  <bdi>{task.title}</bdi>
                </span>
              </label>
              <button
                type="button"
                onClick={() => deleteTask(task.id)}
                aria-label={`מחיקת המשימה: ${task.title}`}
                className="shrink-0 rounded-lg px-3 py-2 text-sm text-slate-500 hover:bg-red-50 hover:text-red-600 focus-visible:ring-2 focus-visible:ring-red-300"
              >
                מחיקה
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
