'use client'

/**
 * BoatsShell — canonical realtime shell for skipper-boats
 * OPERATION-SKIPPER.md §12 §19 — one subscription per app at shell level.
 * - Subscribes to boater:<authUserId> when the user is authenticated via Supabase.
 * - On any change: refreshes Next.js server components via router.refresh()
 *   AND dispatches window event 'boats:refresh' for client components.
 * - enabled: false when no Supabase session → zero WebSocket cost for anon visitors.
 *
 * DO NOT add useSkipperRealtime to any other component in this repo.
 */

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase-client'
import { useSkipperRealtime } from '@/lib/useSkipperRealtime'

export default function BoatsShell({ children }: { children: React.ReactNode }) {
  const [authUserId, setAuthUserId] = useState<string | null>(null)
  const router = useRouter()

  // Resolve Supabase auth user on mount and track auth state changes
  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(({ data }) => {
      setAuthUserId(data.user?.id ?? null)
    })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setAuthUserId(session?.user?.id ?? null)
    })
    return () => subscription.unsubscribe()
  }, [])

  // ONE subscription per app — canonical pattern per §19
  useSkipperRealtime({
    scope: { kind: 'boater', authUserId: authUserId ?? '' },
    onChange: () => {
      // Re-render server components (SSR pages re-fetch their data)
      router.refresh()
      // Also notify any client components listening for live updates
      window.dispatchEvent(new CustomEvent('boats:refresh'))
    },
    enabled: !!authUserId,
  })

  return <>{children}</>
}
