import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

export async function POST(_: Request, { params }: { params: { id: string } }) {
  try {
    await supabaseAdmin.rpc('increment_view_count', { listing_id: params.id })
  } catch {
    // Non-critical — ignore errors
  }
  return NextResponse.json({ ok: true })
}
