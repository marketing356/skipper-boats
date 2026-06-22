import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

export async function GET() {
  const { data } = await supabaseAdmin
    .from('boat_listings')
    .select(`*, listing_photos(*), marina_assets(make, model, year, length_ft, beam_ft, draft_ft, engine_count, engine_make, engine_model, horsepower_per_engine, fuel_type, hull_material, asset_type)`)
    .eq('status', 'active')
    .order('featured', { ascending: false })
    .order('created_at', { ascending: false })
    .limit(50)
  return NextResponse.json(data ?? [])
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const {
      title, description, asking_price, location_city, location_state, seller_email,
      year, make, model, length_ft, beam_ft, draft_ft, engine_count, engine_make,
      engine_model, horsepower_per_engine, fuel_type, hull_material, asset_type, photos
    } = body

    if (!title || !seller_email) {
      return NextResponse.json({ error: 'Title and email required' }, { status: 400 })
    }

    // Create asset record if we have spec data
    let assetId: string | null = null
    if (make || model || year || length_ft) {
      const { data: asset, error: assetError } = await supabaseAdmin
        .from('marina_assets')
        .insert({
          name: title,
          asset_type: asset_type || 'powerboat',
          make: make || null,
          model: model || null,
          year: year ? parseInt(year) : null,
          length_ft: length_ft ? parseFloat(length_ft) : null,
          beam_ft: beam_ft ? parseFloat(beam_ft) : null,
          draft_ft: draft_ft ? parseFloat(draft_ft) : null,
          engine_count: engine_count ? parseInt(engine_count) : null,
          engine_make: engine_make || null,
          engine_model: engine_model || null,
          horsepower_per_engine: horsepower_per_engine ? parseFloat(horsepower_per_engine) : null,
          fuel_type: fuel_type || null,
          hull_material: hull_material || null,
          owner_type: 'customer'
        })
        .select('id')
        .single()

      if (!assetError && asset) {
        assetId = asset.id
      }
    }

    // Create listing
    const { data: listing, error: listingError } = await supabaseAdmin
      .from('boat_listings')
      .insert({
        title,
        description: description || null,
        asking_price: asking_price ? parseInt(asking_price) : null,
        location_city: location_city || null,
        location_state: location_state || null,
        seller_id: seller_email,
        asset_id: assetId,
        status: 'active'
      })
      .select('id')
      .single()

    if (listingError || !listing) {
      return NextResponse.json({ error: listingError?.message || 'Failed to create listing' }, { status: 500 })
    }

    // Save photos
    if (photos?.length) {
      await supabaseAdmin.from('listing_photos').insert(
        photos.map((url: string, i: number) => ({
          listing_id: listing.id,
          url,
          sort_order: i,
          is_hero: i === 0
        }))
      )
    }

    return NextResponse.json({ id: listing.id })
  } catch (e) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
