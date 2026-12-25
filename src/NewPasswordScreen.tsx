import { useState, type FormEvent } from 'react'
import { authErrorMessage, MIN_PASSWORD_LENGTH } from './authErrors'
import { supabase } from './supabase'
import { inputClass, primaryButtonClass } from './ui'

export default function NewPasswordScreen({ onDone }: { onDone: () => void }) {
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setBusy(true)
    const { error } = await supabase.auth.updateUser({ password })
    setBusy(false)
    if (error) setError(authErrorMessage(error))
    else onDone()
  }

  return (
    <main className="mx-auto max-w-sm px-4 py-12 sm:py-20">
      <h1 className="text-3xl font-bold tracking-tight">בחירת סיסמה חדשה</h1>
      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
        <label className="flex flex-col gap-1 text-sm font-medium">
          סיסמה חדשה (לפחות {MIN_PASSWORD_LENGTH} תווים)
          <input
            type="password"
            dir="ltr"
            required
            minLength={MIN_PASSWORD_LENGTH}
            autoComplete="new-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className={inputClass}
          />
        </label>
        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}
        <button type="submit" disabled={busy} className={primaryButtonClass}>
          שמירה
        </button>
      </form>
    </main>
  )
}
