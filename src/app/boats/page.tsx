import { supabaseAdmin } from '@/lib/supabase'
import { BoatListingRow } from '@/lib/types'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ListingCard from '@/components/ListingCard'

interface SearchParams {
  type?: string
  make?: string
  condition?: string
  length?: string
  price?: string
  location?: string
  radius?: string
  view?: string
}

async function getListings(searchParams: SearchParams): Promise<BoatListingRow[]> {
  let query = supabaseAdmin
    .from('boat_listings')
    .select(`*, listing_photos(*), marina_assets(make, model, year, length_ft, beam_ft, draft_ft, engine_count, engine_make, engine_model, horsepower_per_engine, fuel_type, hull_material, asset_type)`)
    .eq('status', 'active')
    .order('featured', { ascending: false })
    .order('created_at', { ascending: false })
    .limit(60)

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

  if (searchParams.type) {
    results = results.filter(r =>
      r.marina_assets?.asset_type?.toLowerCase().includes(searchParams.type!.toLowerCase())
    )
  }

  if (searchParams.make) {
    results = results.filter(r =>
      r.marina_assets?.make?.toLowerCase().includes(searchParams.make!.toLowerCase())
    )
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

const QUICK_TYPES = [
  { label: 'All',            value: '' },
  { label: 'Powerboat',      value: 'powerboat' },
  { label: 'Sailboat',       value: 'sailboat' },
  { label: 'Center Console', value: 'center_console' },
  { label: 'Pontoon',        value: 'pontoon' },
  { label: 'Catamaran',      value: 'catamaran' },
  { label: 'Fishing',        value: 'fishing' },
  { label: 'PWC / Jet Ski',  value: 'pwc' },
]

export default async function BoatsPage({ searchParams }: { searchParams: SearchParams }) {
  const listings = await getListings(searchParams)
  const isListView = searchParams.view === 'list'
  const activeType = searchParams.type ?? ''

  return (
    <>
      <Header />

      {/* ── Filter Bar ── */}
      <div style={{
        position: 'sticky',
        top: 64,
        zIndex: 90,
        background: '#0d2b4b',
        borderBottom: '1px solid rgba(255,255,255,0.08)'
      }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '10px 20px' }}>
          <form method="get" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            {/* Type pills */}
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', flex: 1 }}>
              {QUICK_TYPES.map(t => {
                const isActive = activeType === t.value
                return (
                  <a key={t.value} href={`/boats${t.value ? `?type=${t.value}` : ''}`} style={{
                    padding: '6px 14px',
                    borderRadius: 20,
                    fontSize: 13,
                    fontWeight: isActive ? 700 : 500,
                    textDecoration: 'none',
                    background: isActive ? '#4dd6c8' : 'rgba(255,255,255,0.1)',
                    color: isActive ? '#0d2b4b' : 'rgba(255,255,255,0.82)',
                    border: isActive ? '1.5px solid #4dd6c8' : '1.5px solid rgba(255,255,255,0.15)',
                    transition: 'all 0.15s',
                    whiteSpace: 'nowrap'
                  }}>{t.label}</a>
                )
              })}
            </div>

            {/* Dropdowns */}
            {[
              { name: 'length', label: 'Length', options: [['','Any Length'],['under25','Under 25 ft'],['25to35','25–35 ft'],['35to50','35–50 ft'],['over50','50 ft+']] },
              { name: 'price',  label: 'Price',  options: [['','Any Price'],['under25k','Under $25k'],['25to75k','$25k–$75k'],['75to150k','$75k–$150k'],['over150k','$150k+']] },
              { name: 'condition', label: 'Condition', options: [['','New & Used'],['used','Used'],['new','New']] },
            ].map(({ name, label, options }) => (
              <select key={name} name={name} defaultValue={(searchParams as Record<string,string|undefined>)[name] ?? ''} style={{
                padding: '7px 10px',
                border: '1.5px solid rgba(255,255,255,0.2)',
                borderRadius: 8,
                fontSize: 13,
                color: '#fff',
                background: 'rgba(255,255,255,0.08)',
                appearance: 'auto'
              }}>
                {options.map(([v, l]) => <option key={v} value={v} style={{ color: '#1e293b', background: '#fff' }}>{l}</option>)}
              </select>
            ))}

            <input
              name="location"
              type="text"
              placeholder="ZIP or City"
              defaultValue={searchParams.location ?? ''}
              style={{
                padding: '7px 12px',
                border: '1.5px solid rgba(255,255,255,0.2)',
                borderRadius: 8,
                fontSize: 13,
                color: '#fff',
                background: 'rgba(255,255,255,0.08)',
                outline: 'none',
                width: 150
              }}
            />

            <button type="submit" style={{
              background: '#4dd6c8',
              color: '#0d2b4b',
              border: 'none',
              padding: '8px 20px',
              borderRadius: 8,
              fontSize: 13,
              fontWeight: 700,
              cursor: 'pointer'
            }}>Filter</button>

            {Object.values(searchParams).some(v => v && v !== 'grid') && (
              <a href="/boats" style={{ color: 'rgba(255,255,255,0.55)', fontSize: 13, textDecoration: 'none', padding: '7px 8px' }}>✕ Clear</a>
            )}
          </form>
        </div>
      </div>

      {/* ── Content ── */}
      <main style={{ maxWidth: 1280, margin: '0 auto', padding: '32px 24px' }}>
        {/* Results header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 800, color: '#0d2b4b', marginBottom: 2 }}>
              {activeType ? `${QUICK_TYPES.find(t => t.value === activeType)?.label ?? 'Boats'} For Sale` : 'Boats For Sale'}
            </h1>
            <p style={{ color: '#64748b', fontSize: 14 }}>
              <strong style={{ color: '#1e293b' }}>{listings.length}</strong> boat{listings.length !== 1 ? 's' : ''} found
            </p>
          </div>
          {/* View toggle */}
          <div style={{ display: 'flex', gap: 4, background: '#f1f5f9', borderRadius: 8, padding: 4 }}>
            <a href={`?${new URLSearchParams({ ...searchParams, view: 'grid' } as Record<string,string>).toString()}`} style={{
              padding: '6px 14px', borderRadius: 6, fontSize: 13, fontWeight: 600, textDecoration: 'none',
              background: !isListView ? '#0d2b4b' : 'transparent',
              color: !isListView ? '#fff' : '#64748b'
            }}>⊞ Grid</a>
            <a href={`?${new URLSearchParams({ ...searchParams, view: 'list' } as Record<string,string>).toString()}`} style={{
              padding: '6px 14px', borderRadius: 6, fontSize: 13, fontWeight: 600, textDecoration: 'none',
              background: isListView ? '#0d2b4b' : 'transparent',
              color: isListView ? '#fff' : '#64748b'
            }}>☰ List</a>
          </div>
        </div>

        {listings.length > 0 ? (
          isListView ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {listings.map(listing => <ListingCard key={listing.id} listing={listing} layout="list" />)}
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(272px, 1fr))', gap: 20 }}>
              {listings.map(listing => <ListingCard key={listing.id} listing={listing} />)}
            </div>
          )
        ) : (
          <div style={{ textAlign: 'center', padding: '80px 24px', background: '#fff', borderRadius: 16, border: '2px dashed #e2e8f0' }}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>🔍</div>
            <h3 style={{ fontSize: 22, fontWeight: 700, color: '#0d2b4b', marginBottom: 10 }}>No boats found</h3>
            <p style={{ color: '#64748b', marginBottom: 24 }}>Try adjusting your filters or check back soon.</p>
            <a href="/boats" style={{ color: '#4dd6c8', fontWeight: 700, fontSize: 15, textDecoration: 'none' }}>Clear all filters →</a>
          </div>
        )}
      </main>

      <Footer />
    </>
  )
}
