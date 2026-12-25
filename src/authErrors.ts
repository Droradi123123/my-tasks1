import type { AuthError } from '@supabase/supabase-js'

export const MIN_PASSWORD_LENGTH = 8

const messages: Record<string, string> = {
  invalid_credentials: 'המייל או הסיסמה לא נכונים.',
  email_not_confirmed: 'צריך קודם לאשר את המייל. חפשו את הקישור ששלחנו.',
  user_already_exists: 'כבר יש חשבון עם המייל הזה. נסו להתחבר.',
  email_exists: 'כבר יש חשבון עם המייל הזה. נסו להתחבר.',
  weak_password: 'הסיסמה חלשה מדי. נסו סיסמה ארוכה יותר.',
  same_password: 'הסיסמה החדשה זהה לקודמת.',
  email_address_invalid: 'כתובת המייל לא תקינה.',
  validation_failed: 'כתובת המייל לא תקינה.',
  email_address_not_authorized: 'עדיין אי אפשר לשלוח מיילים לכתובת הזאת.',
  signup_disabled: 'ההרשמה סגורה כרגע.',
  over_email_send_rate_limit: 'נשלחו יותר מדי מיילים. נסו שוב בעוד שעה.',
  over_request_rate_limit: 'יותר מדי ניסיונות. נסו שוב בעוד כמה דקות.',
}

export function authErrorMessage(error: AuthError) {
  return messages[error.code ?? ''] ?? 'משהו השתבש. בדקו את החיבור לאינטרנט ונסו שוב.'
}
