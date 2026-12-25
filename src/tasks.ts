import { useCallback, useEffect, useState } from 'react'
import { supabase } from './supabase'

export type Task = {
  id: string
  title: string
  done: boolean
}

const TABLE = 'my_tasks'
const COLUMNS = 'id, title, done'

// The database returns only the signed-in user's rows, so no user filter is needed here.
export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from(TABLE)
      .select(COLUMNS)
      .order('created_at', { ascending: false })
    if (error) setError('לא הצלחנו לטעון את המשימות. רעננו את הדף.')
    else setTasks(data)
    setLoading(false)
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  async function addTask(title: string) {
    setError('')
    const { data, error } = await supabase.from(TABLE).insert({ title }).select(COLUMNS).single()
    if (error) {
      setError('המשימה לא נשמרה. נסו שוב.')
      return false
    }
    setTasks((current) => [data, ...current])
    return true
  }

  // Toggle and delete show immediately, and reload the real list if saving failed.
  async function toggleTask({ id, done }: Task) {
    setError('')
    setTasks((current) => current.map((task) => (task.id === id ? { ...task, done: !done } : task)))
    const { error } = await supabase.from(TABLE).update({ done: !done }).eq('id', id)
    if (error) {
      await load()
      setError('השינוי לא נשמר. נסו שוב.')
    }
  }

  async function deleteTask(id: string) {
    setError('')
    setTasks((current) => current.filter((task) => task.id !== id))
    const { error } = await supabase.from(TABLE).delete().eq('id', id)
    if (error) {
      await load()
      setError('המשימה לא נמחקה. נסו שוב.')
    }
  }

  return { tasks, loading, error, addTask, toggleTask, deleteTask }
}
