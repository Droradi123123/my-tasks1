import type { Session } from '@supabase/supabase-js'
import { useEffect, useState } from 'react'
import AuthScreen from './AuthScreen'
import NewPasswordScreen from './NewPasswordScreen'
import { openedFromResetLink, supabase } from './supabase'
import TasksScreen from './TasksScreen'

export default function App() {
  // undefined = still checking whether someone is signed in.
  const [session, setSession] = useState<Session | null | undefined>(undefined)
  const [choosingPassword, setChoosingPassword] = useState(openedFromResetLink)

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event, next) => {
      setSession(next)
      if (event === 'PASSWORD_RECOVERY') setChoosingPassword(true)
    })
    return () => data.subscription.unsubscribe()
  }, [])

  if (session === undefined) return <p className="py-20 text-center text-slate-500">טוען…</p>
  if (!session) return <AuthScreen />
  if (choosingPassword) return <NewPasswordScreen onDone={() => setChoosingPassword(false)} />
  return <TasksScreen key={session.user.id} email={session.user.email ?? ''} />
}
