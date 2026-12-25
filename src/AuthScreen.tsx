import { useState, type FormEvent } from 'react'
import { authErrorMessage, MIN_PASSWORD_LENGTH } from './authErrors'
import { emailLinkFailed, supabase } from './supabase'
import { inputClass, primaryButtonClass } from './ui'

type Mode = 'login' | 'signup' | 'forgot'

const text: Record<Mode, { heading: string; submit: string }> = {
  login: { heading: 'התחברות', submit: 'כניסה' },
  signup: { heading: 'הרשמה', submit: 'יצירת חשבון' },
  forgot: { heading: 'איפוס סיסמה', submit: 'שליחת קישור לאיפוס' },
}

export default function AuthScreen() {
  const [mode, setMode] = useState<Mode>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState(
    emailLinkFailed ? 'הקישור מהמייל כבר לא בתוקף. בקשו קישור חדש.' : '',
  )

  function switchMode(next: Mode) {
    setMode(next)
    setError('')
    setNotice('')
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setBusy(true)
    setError('')
    setNotice('')

    const redirectTo = window.location.origin
    if (mode === 'login') {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) setError(authErrorMessage(error))
    } else if (mode === 'signup') {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: redirectTo },
      })
      if (error) setError(authErrorMessage(error))
      // Supabase doesn't reveal whether the address is already registered, so neither do we.
      else if (!data.session)
        setNotice('שלחנו לך מייל עם קישור לאישור. אם כבר יש לך חשבון, פשוט התחברו.')
    } else {
      const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo })
      if (error) setError(authErrorMessage(error))
      else setNotice('אם יש חשבון עם המייל הזה, נשלח אליו קישור לאיפוס.')
    }
    setBusy(false)
  }

  const linkClass = 'font-medium text-indigo-600 hover:underline'

  return (
    <main className="mx-auto max-w-sm px-4 py-12 sm:py-20">
      <h1 className="text-3xl font-bold tracking-tight">המשימות שלי</h1>
      <h2 className="mt-1 text-slate-500">{text[mode].heading}</h2>

      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
        <label className="flex flex-col gap-1 text-sm font-medium">
          מייל
          <input
            type="email"
            dir="ltr"
            required
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={inputClass}
          />
        </label>
        {mode !== 'forgot' && (
          <label className="flex flex-col gap-1 text-sm font-medium">
            {mode === 'signup' ? `סיסמה (לפחות ${MIN_PASSWORD_LENGTH} תווים)` : 'סיסמה'}
            <input
              type="password"
              dir="ltr"
              required
              minLength={mode === 'signup' ? MIN_PASSWORD_LENGTH : undefined}
              autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className={inputClass}
            />
          </label>
        )}
        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}
        {notice && (
          <p role="status" className="rounded-xl bg-indigo-50 px-4 py-3 text-sm text-indigo-900">
            {notice}
          </p>
        )}
        <button type="submit" disabled={busy} className={primaryButtonClass}>
          {busy ? 'רגע…' : text[mode].submit}
        </button>
      </form>

      <div className="mt-6 flex flex-col items-center gap-3 text-sm">
        {mode === 'login' ? (
          <>
            <button type="button" className={linkClass} onClick={() => switchMode('signup')}>
              אין לך חשבון? להרשמה
            </button>
            <button type="button" className={linkClass} onClick={() => switchMode('forgot')}>
              שכחתי סיסמה
            </button>
          </>
        ) : (
          <button type="button" className={linkClass} onClick={() => switchMode('login')}>
            חזרה להתחברות
          </button>
        )}
      </div>
    </main>
  )
}
