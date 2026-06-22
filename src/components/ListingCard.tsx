import { BoatListingRow } from '@/lib/types'

interface Props {
  listing: BoatListingRow
}

export default function ListingCard({ listing }: Props) {
  const hero = listing.listing_photos?.find(p => p.is_hero) || listing.listing_photos?.[0]
  const specs = listing.marina_assets

  const lengthStr = specs?.length_ft ? `${specs.length_ft} ft` : null
  const fuelStr = specs?.fuel_type || null
  const engineStr = specs?.engine_count && specs.engine_count > 1 ? `Twin Engine` : specs?.engine_count === 1 ? 'Single Engine' : null

  const specParts = [lengthStr, fuelStr, engineStr].filter(Boolean)

  return (
    <a href={`/boats/${listing.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
      <div className="listing-card" style={{
        background: '#ffffff',
        borderRadius: 12,
        overflow: 'hidden',
        boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
        border: '1.5px solid #e2e8f0',
        transition: 'all 0.2s ease',
        cursor: 'pointer',
        height: '100%',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* Photo */}
        <div style={{ position: 'relative', height: 200, background: '#e2e8f0', overflow: 'hidden' }}>
          {hero?.url ? (
            <img
              src={hero.url}
              alt={listing.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
            />
          ) : (
            <div style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%)',
              fontSize: 48
            }}>⛵</div>
          )}
          {listing.featured && (
            <div style={{
              position: 'absolute',
              top: 12,
              left: 12,
              background: '#4dd6c8',
              color: '#0d2b4b',
              fontSize: 11,
              fontWeight: 700,
              padding: '4px 10px',
              borderRadius: 20,
              textTransform: 'uppercase',
              letterSpacing: 0.5
            }}>Featured</div>
          )}
        </div>

        {/* Info */}
        <div style={{ padding: '16px 18px 18px', flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#1e293b', lineHeight: 1.3 }}>
            {listing.title}
          </div>

          {specParts.length > 0 && (
            <div style={{ fontSize: 13, color: '#64748b' }}>
              {specParts.join(' · ')}
            </div>
          )}

          {(listing.location_city || listing.location_state) && (
            <div style={{ fontSize: 13, color: '#64748b', display: 'flex', alignItems: 'center', gap: 4 }}>
              <span>📍</span>
              <span>{[listing.location_city, listing.location_state].filter(Boolean).join(', ')}</span>
            </div>
          )}

          <div style={{ marginTop: 'auto', paddingTop: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: '#0d2b4b' }}>
              {listing.asking_price
                ? `$${listing.asking_price.toLocaleString()}`
                : <span style={{ fontSize: 15, fontWeight: 600, color: '#64748b' }}>Make an Offer</span>
              }
            </div>
            <div style={{
              background: '#4dd6c8',
              color: '#0d2b4b',
              fontSize: 12,
              fontWeight: 700,
              padding: '6px 14px',
              borderRadius: 6
            }}>View Details</div>
          </div>
        </div>
      </div>
    </a>
  )
}
