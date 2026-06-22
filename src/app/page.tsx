import { supabaseAdmin } from '@/lib/supabase'
import { BoatListingRow } from '@/lib/types'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ListingCard from '@/components/ListingCard'

async function getFeaturedListings(): Promise<BoatListingRow[]> {
  const { data } = await supabaseAdmin
    .from('boat_listings')
    .select(`*, listing_photos(*), marina_assets(make, model, year, length_ft, beam_ft, draft_ft, engine_count, engine_make, engine_model, horsepower_per_engine, fuel_type, hull_material, asset_type)`)
    .eq('status', 'active')
    .order('featured', { ascending: false })
    .order('created_at', { ascending: false })
    .limit(6)
  return (data as BoatListingRow[]) ?? []
}

export default async function HomePage() {
  const listings = await getFeaturedListings()

  return (
    <>
      <Header />

      {/* HERO */}
      <section style={{
        background: 'linear-gradient(135deg, #0d2b4b 0%, #1a4a7a 60%, #0d3d5f 100%)',
        padding: '80px 24px 72px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Wave decoration */}
        <div style={{
          position: 'absolute',
          bottom: 0, left: 0, right: 0,
          height: 60,
          background: '#f8fafc',
          clipPath: 'ellipse(55% 100% at 50% 100%)'
        }} />

        <div style={{ position: 'relative', maxWidth: 720, margin: '0 auto' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            background: 'rgba(77,214,200,0.15)',
            border: '1px solid rgba(77,214,200,0.3)',
            borderRadius: 20,
            padding: '6px 16px',
            marginBottom: 24
          }}>
            <span style={{ color: '#4dd6c8', fontSize: 13, fontWeight: 600 }}>⚓ Free to List · Verified Specs · No Hidden Fees</span>
          </div>

          <h1 style={{ color: '#ffffff', fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 900, lineHeight: 1.15, marginBottom: 20, letterSpacing: -1 }}>
            The smarter way to<br />
            <span style={{ color: '#4dd6c8' }}>buy and sell boats</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 20, marginBottom: 44, lineHeight: 1.5 }}>
            Verified specs. Real history. No surprises.
          </p>

          {/* Search Bar */}
          <div style={{
            background: '#ffffff',
            borderRadius: 12,
            padding: 8,
            display: 'flex',
            gap: 8,
            flexWrap: 'wrap',
            maxWidth: 700,
            margin: '0 auto',
            boxShadow: '0 8px 40px rgba(0,0,0,0.3)'
          }}>
            <form action="/boats" method="get" style={{ display: 'flex', gap: 8, flex: 1, flexWrap: 'wrap' }}>
              <select name="type" style={{
                flex: '1 1 140px',
                padding: '10px 12px',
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
              </select>
              <select name="length" style={{
                flex: '1 1 140px',
                padding: '10px 12px',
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
              <select name="price" style={{
                flex: '1 1 140px',
                padding: '10px 12px',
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
                placeholder="Location (city, state)"
                style={{
                  flex: '1 1 180px',
                  padding: '10px 14px',
                  border: '1.5px solid #e2e8f0',
                  borderRadius: 8,
                  fontSize: 14,
                  color: '#1e293b',
                  outline: 'none'
                }}
              />
              <button type="submit" style={{
                background: '#4dd6c8',
                color: '#0d2b4b',
                border: 'none',
                padding: '10px 28px',
                borderRadius: 8,
                fontSize: 15,
                fontWeight: 700,
                cursor: 'pointer',
                whiteSpace: 'nowrap'
              }}>Search Boats</button>
            </form>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section style={{ background: '#0d2b4b', padding: '0' }}>
        <div style={{
          maxWidth: 1200,
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'center',
          gap: 0,
          flexWrap: 'wrap'
        }}>
          {[
            { icon: '🚢', label: '500+ Listings' },
            { icon: '✅', label: 'Verified Specs' },
            { icon: '💬', label: 'Instant Inquiry' },
            { icon: '🆓', label: 'Free to Browse' },
          ].map((stat, i) => (
            <div key={i} style={{
              padding: '14px 32px',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              borderRight: i < 3 ? '1px solid rgba(255,255,255,0.1)' : 'none'
            }}>
              <span style={{ fontSize: 18 }}>{stat.icon}</span>
              <span style={{ color: 'rgba(255,255,255,0.85)', fontSize: 14, fontWeight: 600 }}>{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED LISTINGS */}
      <section style={{ padding: '64px 24px', maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ marginBottom: 40 }}>
          <h2 style={{ fontSize: 32, fontWeight: 800, color: '#0d2b4b', marginBottom: 8 }}>
            {listings.length > 0 ? 'Featured Listings' : 'Browse All Boats'}
          </h2>
          <p style={{ color: '#64748b', fontSize: 16 }}>
            {listings.length > 0
              ? 'Hand-picked boats from verified sellers'
              : 'Be the first to list your boat — it\'s free'
            }
          </p>
        </div>

        {listings.length > 0 ? (
          <>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: 24
            }}>
              {listings.map(listing => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: 44 }}>
              <a href="/boats" style={{
                background: '#0d2b4b',
                color: '#fff',
                padding: '14px 36px',
                borderRadius: 10,
                textDecoration: 'none',
                fontWeight: 700,
                fontSize: 16,
                display: 'inline-block'
              }}>View All Listings →</a>
            </div>
          </>
        ) : (
          <div style={{
            textAlign: 'center',
            padding: '80px 24px',
            background: '#fff',
            borderRadius: 16,
            border: '2px dashed #e2e8f0'
          }}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>⛵</div>
            <h3 style={{ fontSize: 24, fontWeight: 700, color: '#0d2b4b', marginBottom: 12 }}>No listings yet</h3>
            <p style={{ color: '#64748b', marginBottom: 28 }}>Be the first to list your boat — it takes less than 5 minutes.</p>
            <a href="/sell" style={{
              background: '#4dd6c8',
              color: '#0d2b4b',
              padding: '12px 32px',
              borderRadius: 8,
              textDecoration: 'none',
              fontWeight: 700,
              fontSize: 15
            }}>List Your Boat Free</a>
          </div>
        )}
      </section>

      {/* HOW IT WORKS */}
      <section style={{ background: '#ffffff', padding: '64px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 style={{ fontSize: 32, fontWeight: 800, color: '#0d2b4b', marginBottom: 8 }}>How It Works</h2>
            <p style={{ color: '#64748b', fontSize: 16 }}>Buying or selling — we make it simple</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 32 }}>
            {[
              {
                icon: '🔍',
                title: 'Browse Verified Listings',
                desc: 'Every listing has specs verified from the owner\'s digital vessel record — make, model, engine, dimensions, and more.'
              },
              {
                icon: '💬',
                title: 'Contact the Seller',
                desc: 'Reach out directly through our secure messaging system. Ask questions, schedule a showing, or make an offer.'
              },
              {
                icon: '✅',
                title: 'Buy with Confidence',
                desc: 'Verified history, real specs, no surprises. Know exactly what you\'re getting before you commit.'
              }
            ].map((step, i) => (
              <div key={i} style={{
                padding: 32,
                background: '#f8fafc',
                borderRadius: 16,
                border: '1.5px solid #e2e8f0',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>{step.icon}</div>
                <div style={{
                  display: 'inline-block',
                  width: 28, height: 28,
                  background: '#4dd6c8',
                  borderRadius: '50%',
                  color: '#0d2b4b',
                  fontWeight: 800,
                  fontSize: 14,
                  lineHeight: '28px',
                  marginBottom: 16
                }}>{i + 1}</div>
                <h3 style={{ fontSize: 20, fontWeight: 700, color: '#0d2b4b', marginBottom: 10 }}>{step.title}</h3>
                <p style={{ color: '#64748b', lineHeight: 1.6, fontSize: 15 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SELL CTA */}
      <section style={{
        background: 'linear-gradient(135deg, #0d2b4b 0%, #1a4a7a 100%)',
        padding: '80px 24px',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: 620, margin: '0 auto' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🚢</div>
          <h2 style={{ color: '#ffffff', fontSize: 36, fontWeight: 900, marginBottom: 16, letterSpacing: -0.5 }}>
            Selling a boat?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 18, marginBottom: 36, lineHeight: 1.6 }}>
            Get your boat in front of serious buyers. List in minutes with verified specs pulled from your AyeAyeSkipper vessel profile.
          </p>
          <a href="/sell" style={{
            background: '#4dd6c8',
            color: '#0d2b4b',
            padding: '16px 44px',
            borderRadius: 10,
            textDecoration: 'none',
            fontWeight: 800,
            fontSize: 17,
            display: 'inline-block',
            boxShadow: '0 4px 20px rgba(77,214,200,0.4)'
          }}>List Your Boat Free →</a>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, marginTop: 16 }}>
            Free to list. No hidden fees. No payment required.
          </p>
        </div>
      </section>

      <Footer />
    </>
  )
}
