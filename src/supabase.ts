import { createClient } from '@supabase/supabase-js'

// Both values are public by design: they ship to every browser. What protects the data is
// the row level security on the table (see supabase/my_tasks.sql). Never put a secret key here.
const SUPABASE_URL = 'https://zqfscuwkxcoktpjhaebv.supabase.co'
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_JxdYGXYsOzPNAC9avS8wfA_SExSJIHc'

// Links in Supabase emails land here with details in the hash. Read it before the client clears it.
const hash = new URLSearchParams(window.location.hash.slice(1))
export const openedFromResetLink = hash.get('type') === 'recovery'
export const emailLinkFailed = hash.has('error_code') || hash.has('error')

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
