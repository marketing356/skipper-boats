import { BoatListingRow } from '@/lib/types'

interface Props {
  listing: BoatListingRow
  layout?: 'grid' | 'list'
}

export default function ListingCard({ listing, layout = 'grid' }: Props) {
  const hero = listing.listing_photos?.find(p => p.is_hero) || listing.listing_photos?.[0]
  const specs = listing.marina_assets

  const year = specs?.year
  const make = specs?.make
  const model = specs?.model
  const titleLine = [year, make, model].filter(Boolean).join(' ') || listing.title

  const lengthStr = specs?.length_ft ? `${specs.length_ft} ft` : null
  const engineStr = (() => {
    const parts = []
    if (specs?.engine_count && specs.engine_count > 1) parts.push(specs.engine_count === 2 ? 'Twin' : `${specs.engine_count}×`)
    if (specs?.engine_make) parts.push(specs.engine_make)
    if (specs?.fuel_type) parts.push(specs.fuel_type.charAt(0).toUpperCase() + specs.fuel_type.slice(1))
    return parts.join(' ') || (specs?.fuel_type ? specs.fuel_type.charAt(0).toUpperCase() + specs.fuel_type.slice(1) : null)
  })()

  const photoCount = listing.listing_photos?.length ?? 0
  const condition = 'Used' // future: add condition field

  if (layout === 'list') {
    return (
      <a href={`/boats/${listing.id}`} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
        <div className="listing-card" style={{
          background: '#fff',
          borderRadius: 10,
          border: '1.5px solid #e2e8f0',
          boxShadow: '0 1px 6px rgba(0,0,0,0.06)',
          display: 'flex',
          overflow: 'hidden',
          transition: 'all 0.2s ease',
          cursor: 'pointer'
        }}>
          {/* Photo */}
          <div style={{ position: 'relative', width: 240, flexShrink: 0, background: '#e2e8f0' }}>
            {hero?.url ? (
              <img src={hero.url} alt={titleLine}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', minHeight: 170 }}
                onError={e => { (e.target as HTMLImageElement).style.display = 'none' }} />
            ) : (
              <div style={{ width: '100%', height: 170, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48, background: 'linear-gradient(135deg,#e2e8f0,#cbd5e1)' }}>⛵</div>
            )}
            <div style={{ position: 'absolute', top: 8, left: 8, display: 'flex', gap: 6 }}>
              <span style={{ background: 'rgba(13,43,75,0.85)', color: '#fff', fontSize: 10, fontWeight: 700, padding: '3px 8px', borderRadius: 12, textTransform: 'uppercase', letterSpacing: 0.3 }}>{condition}</span>
              {listing.featured && <span style={{ background: '#4dd6c8', color: '#0d2b4b', fontSize: 10, fontWeight: 700, padding: '3px 8px', borderRadius: 12, textTransform: 'uppercase', letterSpacing: 0.3 }}>Featured</span>}
            </div>
            {photoCount > 1 && (
              <div style={{ position: 'absolute', bottom: 8, right: 8, background: 'rgba(0,0,0,0.55)', color: '#fff', fontSize: 11, padding: '2px 8px', borderRadius: 10, display: 'flex', alignItems: 'center', gap: 4 }}>
                📷 {photoCount}
              </div>
            )}
          </div>
          {/* Info */}
          <div style={{ flex: 1, padding: '18px 22px', display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: '#0d2b4b', lineHeight: 1.2 }}>{titleLine}</div>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 2 }}>
              {lengthStr && <span style={{ fontSize: 13, color: '#475569' }}>📐 {lengthStr}</span>}
              {engineStr && <span style={{ fontSize: 13, color: '#475569' }}>⚙️ {engineStr}</span>}
              {(listing.location_city || listing.location_state) && (
                <span style={{ fontSize: 13, color: '#475569' }}>📍 {[listing.location_city, listing.location_state].filter(Boolean).join(', ')}</span>
              )}
            </div>
            <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 2 }}>Private Seller</div>
            <div style={{ marginTop: 'auto', paddingTop: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ fontSize: 24, fontWeight: 900, color: '#0d2b4b' }}>
                {listing.asking_price ? `$${listing.asking_price.toLocaleString()}` : <span style={{ fontSize: 16, color: '#64748b', fontWeight: 600 }}>Make an Offer</span>}
              </div>
              <button style={{ background: '#4dd6c8', color: '#0d2b4b', border: 'none', padding: '9px 20px', borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
                Request Info
              </button>
            </div>
          </div>
        </div>
      </a>
    )
  }

  return (
    <a href={`/boats/${listing.id}`} style={{ textDecoration: 'none', color: 'inherit', display: 'block', height: '100%' }}>
      <div className="listing-card" style={{
        background: '#ffffff',
        borderRadius: 10,
        overflow: 'hidden',
        boxShadow: '0 1px 8px rgba(0,0,0,0.08)',
        border: '1.5px solid #e2e8f0',
        transition: 'all 0.2s ease',
        cursor: 'pointer',
        height: '100%',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* Photo */}
        <div style={{ position: 'relative', height: 196, background: '#e2e8f0', overflow: 'hidden', flexShrink: 0 }}>
          {hero?.url ? (
            <img src={hero.url} alt={titleLine}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              onError={e => { (e.target as HTMLImageElement).style.display = 'none' }} />
          ) : (
            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg,#e2e8f0,#cbd5e1)', fontSize: 52 }}>⛵</div>
          )}
          {/* Badges */}
          <div style={{ position: 'absolute', top: 10, left: 10, display: 'flex', gap: 6 }}>
            <span style={{ background: 'rgba(13,43,75,0.85)', color: '#fff', fontSize: 10, fontWeight: 700, padding: '3px 9px', borderRadius: 12, textTransform: 'uppercase', letterSpacing: 0.3 }}>{condition}</span>
            {listing.featured && <span style={{ background: '#4dd6c8', color: '#0d2b4b', fontSize: 10, fontWeight: 700, padding: '3px 9px', borderRadius: 12, textTransform: 'uppercase', letterSpacing: 0.3 }}>Featured</span>}
          </div>
          {photoCount > 1 && (
            <div style={{ position: 'absolute', bottom: 9, right: 9, background: 'rgba(0,0,0,0.55)', color: '#fff', fontSize: 11, padding: '3px 9px', borderRadius: 12 }}>
              📷 {photoCount}
            </div>
          )}
        </div>

        {/* Info */}
        <div style={{ padding: '14px 16px 16px', flex: 1, display: 'flex', flexDirection: 'column', gap: 5 }}>
          {/* Price */}
          <div style={{ fontSize: 20, fontWeight: 900, color: '#0d2b4b' }}>
            {listing.asking_price ? `$${listing.asking_price.toLocaleString()}` : <span style={{ fontSize: 15, fontWeight: 600, color: '#64748b' }}>Make an Offer</span>}
          </div>

          {/* Title */}
          <div style={{ fontSize: 15, fontWeight: 700, color: '#1e293b', lineHeight: 1.3 }}>
            {titleLine}
          </div>

          {/* Spec row */}
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 1 }}>
            {lengthStr && <span style={{ fontSize: 12, color: '#64748b' }}>{lengthStr}</span>}
            {engineStr && <span style={{ fontSize: 12, color: '#64748b' }}>· {engineStr}</span>}
          </div>

          {/* Location + seller */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 2 }}>
            {(listing.location_city || listing.location_state) ? (
              <span style={{ fontSize: 12, color: '#64748b' }}>
                📍 {[listing.location_city, listing.location_state].filter(Boolean).join(', ')}
              </span>
            ) : <span />}
            <span style={{ fontSize: 11, color: '#94a3b8' }}>Private</span>
          </div>

          {/* CTA */}
          <div style={{ marginTop: 'auto', paddingTop: 12 }}>
            <div style={{
              background: '#4dd6c8',
              color: '#0d2b4b',
              fontSize: 13,
              fontWeight: 700,
              padding: '9px 0',
              borderRadius: 7,
              textAlign: 'center',
              width: '100%'
            }}>Request Info</div>
          </div>
        </div>
      </div>
    </a>
  )
}
