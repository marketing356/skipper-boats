import { supabaseAdmin } from '@/lib/supabase'
import { BoatListingRow } from '@/lib/types'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ListingCard from '@/components/ListingCard'

interface SearchParams {
  type?: string
  length?: string
  price?: string
  location?: string
}

async function getListings(searchParams: SearchParams): Promise<BoatListingRow[]> {
  let query = supabaseAdmin
    .from('boat_listings')
    .select(`*, listing_photos(*), marina_assets(make, model, year, length_ft, beam_ft, draft_ft, engine_count, engine_make, engine_model, horsepower_per_engine, fuel_type, hull_material, asset_type)`)
    .eq('status', 'active')
    .order('featured', { ascending: false })
    .order('created_at', { ascending: false })
    .limit(50)

  if (searchParams.location) {
    query = query.or(`location_city.ilike.%${searchParams.location}%,location_state.ilike.%${searchParams.location}%`)
  }

  if (searchParams.price) {
    if (searchParams.price === 'under25k') query = query.lt('asking_price', 25000)
    else if (searchParams.price === '25to75k') query = query.gte('asking_price', 25000).lte('asking_price', 75000)
    else if (searchParams.price === '75to150k') query = query.gte('asking_price', 75000).lte('asking_price', 150000)
    else if (searchParams.price === 'over150k') query = query.gte('asking_price', 150000)
  }

  const { data } = await query
  let results = (data as BoatListingRow[]) ?? []

  // Client-side filter for type and length (need join on marina_assets)
  if (searchParams.type) {
    results = results.filter(r => r.marina_assets?.asset_type?.toLowerCase().includes(searchParams.type!.toLowerCase()))
  }

  if (searchParams.length) {
    results = results.filter(r => {
      const len = r.marina_assets?.length_ft
      if (!len) return true
      if (searchParams.length === 'under25') return len < 25
      if (searchParams.length === '25to35') return len >= 25 && len <= 35
      if (searchParams.length === '35to50') return len > 35 && len <= 50
      if (searchParams.length === 'over50') return len > 50
      return true
    })
  }

  return results
}

export default async function BoatsPage({ searchParams }: { searchParams: SearchParams }) {
  const listings = await getListings(searchParams)

  return (
    <>
      <Header />

      {/* Filter Bar */}
      <div style={{
        position: 'sticky',
        top: 64,
        zIndex: 90,
        background: '#ffffff',
        borderBottom: '1.5px solid #e2e8f0',
        boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '12px 24px' }}>
          <form method="get" style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
            <select name="type" defaultValue={searchParams.type || ''} style={{
              padding: '9px 12px',
              border: '1.5px solid #e2e8f0',
              borderRadius: 8,
              fontSize: 14,
              color: '#1e293b',
              background: '#fff'
            }}>
              <option value="">All Types</option>
              <option value="powerboat">Powerboat</option>
              <option value="sailboat">Sailboat</option>
              <option value="pontoon">Pontoon</option>
              <option value="center_console">Center Console</option>
              <option value="catamaran">Catamaran</option>
              <option value="other">Other</option>
            </select>

            <select name="length" defaultValue={searchParams.length || ''} style={{
              padding: '9px 12px',
              border: '1.5px solid #e2e8f0',
              borderRadius: 8,
              fontSize: 14,
              color: '#1e293b',
              background: '#fff'
            }}>
              <option value="">Any Length</option>
              <option value="under25">Under 25 ft</option>
              <option value="25to35">25–35 ft</option>
              <option value="35to50">35–50 ft</option>
              <option value="over50">50 ft+</option>
            </select>

            <select name="price" defaultValue={searchParams.price || ''} style={{
              padding: '9px 12px',
              border: '1.5px solid #e2e8f0',
              borderRadius: 8,
              fontSize: 14,
              color: '#1e293b',
              background: '#fff'
            }}>
              <option value="">Any Price</option>
              <option value="under25k">Under $25k</option>
              <option value="25to75k">$25k–$75k</option>
              <option value="75to150k">$75k–$150k</option>
              <option value="over150k">$150k+</option>
            </select>

            <input
              name="location"
              type="text"
              placeholder="Location..."
              defaultValue={searchParams.location || ''}
              style={{
                padding: '9px 14px',
                border: '1.5px solid #e2e8f0',
                borderRadius: 8,
                fontSize: 14,
                color: '#1e293b',
                outline: 'none',
                width: 180
              }}
            />

            <button type="submit" style={{
              background: '#4dd6c8',
              color: '#0d2b4b',
              border: 'none',
              padding: '9px 22px',
              borderRadius: 8,
              fontSize: 14,
              fontWeight: 700,
              cursor: 'pointer'
            }}>Filter</button>

            {Object.values(searchParams).some(Boolean) && (
              <a href="/boats" style={{
                color: '#64748b',
                fontSize: 14,
                textDecoration: 'none',
                padding: '9px 12px'
              }}>Clear All</a>
            )}
          </form>
        </div>
      </div>

      {/* Content */}
      <main style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px' }}>
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 28, fontWeight: 800, color: '#0d2b4b', marginBottom: 4 }}>Boats for Sale</h1>
          <p style={{ color: '#64748b', fontSize: 15 }}>
            <strong style={{ color: '#1e293b' }}>{listings.length}</strong> boat{listings.length !== 1 ? 's' : ''} found
            {Object.values(searchParams).some(Boolean) && ' (filtered)'}
          </p>
        </div>

        {listings.length > 0 ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: 24
          }}>
            {listings.map(listing => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        ) : (
          <div style={{
            textAlign: 'center',
            padding: '80px 24px',
            background: '#fff',
            borderRadius: 16,
            border: '2px dashed #e2e8f0'
          }}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>🔍</div>
            <h3 style={{ fontSize: 24, fontWeight: 700, color: '#0d2b4b', marginBottom: 12 }}>No boats found</h3>
            <p style={{ color: '#64748b', marginBottom: 24 }}>Try adjusting your filters or check back soon.</p>
            <a href="/boats" style={{
              color: '#4dd6c8',
              fontWeight: 700,
              fontSize: 15,
              textDecoration: 'none'
            }}>Clear filters →</a>
          </div>
        )}
      </main>

      <Footer />
    </>
  )
}
