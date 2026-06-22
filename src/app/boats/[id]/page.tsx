import { supabaseAdmin } from '@/lib/supabase'
import { notFound } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ListingCard from '@/components/ListingCard'
import PhotoGallery from '@/components/PhotoGallery'
import InquiryForm from '@/components/InquiryForm'
import { BoatListingRow } from '@/lib/types'

export async function generateMetadata({ params }: { params: { id: string } }) {
  const { data } = await supabaseAdmin
    .from('boat_listings')
    .select('title, asking_price, location_city, location_state')
    .eq('id', params.id)
    .single()
  if (!data) return { title: 'Listing Not Found' }
  return {
    title: `${data.title} — ${data.asking_price ? `$${data.asking_price.toLocaleString()}` : 'Make Offer'} | AyeAyeSkipper Boats`,
    description: `${data.title} for sale${data.location_city ? ` in ${data.location_city}, ${data.location_state}` : ''}. View specs, photos, and contact the seller.`,
  }
}

async function getListing(id: string): Promise<BoatListingRow | null> {
  const { data } = await supabaseAdmin
    .from('boat_listings')
    .select(`*, listing_photos(*), marina_assets(make, model, year, length_ft, beam_ft, draft_ft, engine_count, engine_make, engine_model, horsepower_per_engine, fuel_type, hull_material, asset_type)`)
    .eq('id', id)
    .single()
  return (data as BoatListingRow) ?? null
}

async function getSimilarListings(listing: BoatListingRow): Promise<BoatListingRow[]> {
  const assetType = listing.marina_assets?.asset_type
  let query = supabaseAdmin
    .from('boat_listings')
    .select(`*, listing_photos(*), marina_assets(make, model, year, length_ft, beam_ft, draft_ft, engine_count, engine_make, engine_model, horsepower_per_engine, fuel_type, hull_material, asset_type)`)
    .eq('status', 'active')
    .neq('id', listing.id)
    .limit(3)

  const { data } = await query
  return (data as BoatListingRow[]) ?? []
}

function SpecRow({ label, value }: { label: string; value: string | number | null | undefined }) {
  if (!value && value !== 0) return null
  return (
    <tr>
      <td style={{ padding: '10px 16px', color: '#64748b', fontSize: 14, fontWeight: 500, borderBottom: '1px solid #f1f5f9', whiteSpace: 'nowrap' }}>{label}</td>
      <td style={{ padding: '10px 16px', color: '#1e293b', fontSize: 14, fontWeight: 600, borderBottom: '1px solid #f1f5f9' }}>{value}</td>
    </tr>
  )
}

export default async function ListingPage({ params }: { params: { id: string } }) {
  const listing = await getListing(params.id)
  if (!listing) notFound()

  const similar = await getSimilarListings(listing)
  const specs = listing.marina_assets
  const photos = listing.listing_photos?.sort((a, b) => a.sort_order - b.sort_order) ?? []

  const heroPhoto = photos.find(p => p.is_hero) || photos[0]

  // Engine display
  const engineDisplay = () => {
    const parts = []
    if (specs?.engine_count && specs.engine_count > 1) parts.push(specs.engine_count === 2 ? 'Twin' : `${specs.engine_count}x`)
    if (specs?.engine_make) parts.push(specs.engine_make)
    if (specs?.engine_model) parts.push(specs.engine_model)
    return parts.join(' ') || null
  }

  const beamDisplay = specs?.beam_ft ? `${Math.floor(specs.beam_ft)} ft ${Math.round((specs.beam_ft % 1) * 12)} in` : null
  const draftDisplay = specs?.draft_ft ? `${Math.floor(specs.draft_ft)} ft ${Math.round((specs.draft_ft % 1) * 12)} in` : null

  return (
    <>
      <Header />

      <main style={{ maxWidth: 1160, margin: '0 auto', padding: '32px 24px' }}>

        {/* Breadcrumb */}
        <div style={{ fontSize: 13, color: '#64748b', marginBottom: 20, display: 'flex', gap: 6, alignItems: 'center' }}>
          <a href="/" style={{ color: '#64748b', textDecoration: 'none' }}>Home</a>
          <span>›</span>
          <a href="/boats" style={{ color: '#64748b', textDecoration: 'none' }}>Browse Boats</a>
          <span>›</span>
          <span style={{ color: '#1e293b' }}>{listing.title}</span>
        </div>

        {/* Photo Gallery */}
        <PhotoGallery photos={photos} title={listing.title} />

        {/* Two column layout */}
        <div style={{ display: 'flex', gap: 36, marginTop: 36, alignItems: 'flex-start', flexWrap: 'wrap' }}>

          {/* LEFT — Details */}
          <div style={{ flex: '1 1 500px', minWidth: 0 }}>
            {/* Title + Price */}
            <div style={{ marginBottom: 24 }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                <h1 style={{ fontSize: 30, fontWeight: 900, color: '#0d2b4b', lineHeight: 1.2, margin: 0, flex: 1 }}>
                  {listing.title}
                </h1>
                {listing.featured && (
                  <div style={{
                    background: '#4dd6c8',
                    color: '#0d2b4b',
                    fontSize: 12,
                    fontWeight: 700,
                    padding: '4px 12px',
                    borderRadius: 20,
                    whiteSpace: 'nowrap'
                  }}>⭐ Featured</div>
                )}
              </div>

              <div style={{ marginTop: 12, display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'center' }}>
                <div style={{ fontSize: 34, fontWeight: 900, color: '#0d2b4b' }}>
                  {listing.asking_price
                    ? `$${listing.asking_price.toLocaleString()}`
                    : <span style={{ fontSize: 22, color: '#64748b' }}>Make an Offer</span>
                  }
                </div>
                {(listing.location_city || listing.location_state) && (
                  <div style={{ fontSize: 15, color: '#64748b', display: 'flex', alignItems: 'center', gap: 4 }}>
                    <span>📍</span>
                    <span>{[listing.location_city, listing.location_state].filter(Boolean).join(', ')}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Specs Table */}
            {specs && (
              <div style={{ marginBottom: 32 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                  <h2 style={{ fontSize: 20, fontWeight: 800, color: '#0d2b4b', margin: 0 }}>Vessel Specifications</h2>
                  <div style={{
                    background: '#e8faf8',
                    border: '1.5px solid #4dd6c8',
                    borderRadius: 20,
                    padding: '3px 12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 5
                  }}>
                    <span style={{ color: '#4dd6c8', fontSize: 13 }}>✓</span>
                    <span style={{ fontSize: 12, fontWeight: 600, color: '#0d7a70' }}>Verified Specs</span>
                  </div>
                </div>
                <p style={{ fontSize: 12, color: '#64748b', marginBottom: 12 }}>
                  Specifications verified from owner&apos;s digital vessel record
                </p>
                <div style={{ border: '1.5px solid #e2e8f0', borderRadius: 12, overflow: 'hidden' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <tbody>
                      <SpecRow label="Make & Model" value={[specs.make, specs.model].filter(Boolean).join(' ') || null} />
                      <SpecRow label="Year" value={specs.year} />
                      <SpecRow label="Length" value={specs.length_ft ? `${specs.length_ft} ft` : null} />
                      <SpecRow label="Beam" value={beamDisplay} />
                      <SpecRow label="Draft" value={draftDisplay} />
                      <SpecRow label="Engine" value={engineDisplay()} />
                      <SpecRow label="Horsepower" value={specs.horsepower_per_engine ? `${specs.horsepower_per_engine} HP${specs.engine_count && specs.engine_count > 1 ? ' each' : ''}` : null} />
                      <SpecRow label="Fuel Type" value={specs.fuel_type ? specs.fuel_type.charAt(0).toUpperCase() + specs.fuel_type.slice(1) : null} />
                      <SpecRow label="Hull Material" value={specs.hull_material ? specs.hull_material.charAt(0).toUpperCase() + specs.hull_material.slice(1) : null} />
                      <SpecRow label="Boat Type" value={specs.asset_type ? specs.asset_type.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase()) : null} />
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Description */}
            {listing.description && (
              <div style={{ marginBottom: 32 }}>
                <h2 style={{ fontSize: 20, fontWeight: 800, color: '#0d2b4b', marginBottom: 14 }}>About This Boat</h2>
                <div style={{
                  background: '#ffffff',
                  border: '1.5px solid #e2e8f0',
                  borderRadius: 12,
                  padding: '20px 24px',
                  lineHeight: 1.7,
                  color: '#374151',
                  fontSize: 15
                }}>
                  {listing.description.split('\n').map((para, i) => (
                    <p key={i} style={{ marginBottom: 12, marginTop: 0 }}>{para}</p>
                  ))}
                </div>
              </div>
            )}

            {/* Seller Info */}
            <div style={{ marginBottom: 32 }}>
              <h2 style={{ fontSize: 20, fontWeight: 800, color: '#0d2b4b', marginBottom: 14 }}>Seller Information</h2>
              <div style={{
                background: '#ffffff',
                border: '1.5px solid #e2e8f0',
                borderRadius: 12,
                padding: '20px 24px',
                display: 'flex',
                alignItems: 'center',
                gap: 14
              }}>
                <div style={{
                  width: 48, height: 48,
                  background: '#e8faf8',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 24
                }}>👤</div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: '#1e293b' }}>Private Seller</div>
                  <div style={{ fontSize: 14, color: '#64748b', marginTop: 2 }}>
                    Listed {new Date(listing.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </div>
                  <div style={{ fontSize: 13, color: '#64748b', marginTop: 2 }}>
                    {listing.view_count} view{listing.view_count !== 1 ? 's' : ''}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT — Inquiry Form (sticky) */}
          <div style={{ flex: '0 0 320px', position: 'sticky', top: 88, alignSelf: 'flex-start' }}>
            <InquiryForm listingId={listing.id} askingPrice={listing.asking_price} />
          </div>
        </div>

        {/* Similar Boats */}
        {similar.length > 0 && (
          <section style={{ marginTop: 64 }}>
            <h2 style={{ fontSize: 24, fontWeight: 800, color: '#0d2b4b', marginBottom: 24 }}>Similar Boats</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 24 }}>
              {similar.map(s => <ListingCard key={s.id} listing={s} />)}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </>
  )
}
