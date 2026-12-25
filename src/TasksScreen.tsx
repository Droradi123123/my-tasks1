import { useState, type FormEvent } from 'react'
import { celebrate } from './confetti'
import { supabase } from './supabase'
import { useTasks } from './tasks'
import { inputClass, primaryButtonClass } from './ui'

export default function TasksScreen({ email }: { email: string }) {
  const { tasks, loading, error, addTask, toggleTask, deleteTask } = useTasks()
  const [title, setTitle] = useState('')
  const [adding, setAdding] = useState(false)
  const openCount = tasks.filter((task) => !task.done).length

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const trimmed = title.trim()
    if (!trimmed || adding) return
    setAdding(true)
    const saved = await addTask(trimmed)
    setAdding(false)
    if (!saved) return
    celebrate()
    // Keep anything typed while the task was being saved.
    setTitle((current) => (current.trim() === trimmed ? '' : current))
  }

  return (
    <main className="mx-auto max-w-xl px-4 py-8 sm:py-14">
      <header className="mb-6">
        <div className="mb-4 flex items-center justify-between gap-3 text-sm text-slate-500">
          <span dir="ltr" className="min-w-0 truncate">
            {email}
          </span>
          <button
            type="button"
            onClick={() => void supabase.auth.signOut({ scope: 'local' })}
            className="shrink-0 font-medium text-indigo-600 hover:underline"
          >
            התנתקות
          </button>
        </div>
        <h1 className="text-3xl font-bold tracking-tight">המשימות שלי</h1>
        <p className="mt-1 text-slate-500" aria-live="polite">
          {loading
            ? 'טוען…'
            : tasks.length === 0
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
          className={`${inputClass} flex-1`}
        />
        <button type="submit" disabled={!title.trim() || adding} className={primaryButtonClass}>
          הוספה
        </button>
      </form>

      {error && (
        <p role="alert" className="mt-3 text-sm text-red-600">
          {error}
        </p>
      )}

      {loading ? null : tasks.length === 0 ? (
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
                  onChange={() => void toggleTask(task)}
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
                onClick={() => void deleteTask(task.id)}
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
