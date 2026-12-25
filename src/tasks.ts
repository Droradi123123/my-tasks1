import { useEffect, useState } from 'react'

export type Task = {
  id: string
  title: string
  done: boolean
}

// Temporary browser storage. Supabase will replace this file's internals later.
const STORAGE_KEY = 'my-tasks'

function isTask(value: unknown): value is Task {
  const task = value as Task | null
  return (
    typeof task?.id === 'string' &&
    typeof task.title === 'string' &&
    typeof task.done === 'boolean'
  )
}

function parseTasks(raw: string | null): Task[] {
  try {
    const data: unknown = JSON.parse(raw ?? '[]')
    return Array.isArray(data) ? data.filter(isTask) : []
  } catch {
    return []
  }
}

function loadTasks(): Task[] {
  try {
    return parseTasks(localStorage.getItem(STORAGE_KEY))
  } catch {
    return []
  }
}

// crypto.randomUUID is missing on plain http (e.g. testing from a phone on the local network).
function newId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks)
  const [saveFailed, setSaveFailed] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
      setSaveFailed(false)
    } catch {
      setSaveFailed(true)
    }
  }, [tasks])

  // Keep several open tabs in sync so one doesn't overwrite the other.
  useEffect(() => {
    function onStorage(event: StorageEvent) {
      if (event.key === STORAGE_KEY) setTasks(parseTasks(event.newValue))
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  return {
    tasks,
    saveFailed,
    addTask: (title: string) =>
      setTasks((current) => [{ id: newId(), title, done: false }, ...current]),
    toggleTask: (id: string) =>
      setTasks((current) =>
        current.map((task) => (task.id === id ? { ...task, done: !task.done } : task)),
      ),
    deleteTask: (id: string) =>
      setTasks((current) => current.filter((task) => task.id !== id)),
  }
}
