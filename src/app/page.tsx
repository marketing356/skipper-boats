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

const BOAT_TYPES = [
  { label: 'Powerboat',       icon: '🚤', value: 'powerboat' },
  { label: 'Sailboat',        icon: '⛵', value: 'sailboat' },
  { label: 'Center Console',  icon: '🎣', value: 'center_console' },
  { label: 'Pontoon',         icon: '🛥️', value: 'pontoon' },
  { label: 'Catamaran',       icon: '⛵', value: 'catamaran' },
  { label: 'Fishing',         icon: '🐟', value: 'fishing' },
  { label: 'Bass Boat',       icon: '🎣', value: 'bass' },
  { label: 'Jet Ski / PWC',   icon: '💨', value: 'pwc' },
  { label: 'Other',           icon: '🚢', value: 'other' },
]

const TYPE_TILES = [
  { label: 'Powerboats',     icon: '🚤', value: 'powerboat',     desc: 'Bowriders, cruisers & more' },
  { label: 'Sailboats',      icon: '⛵', value: 'sailboat',      desc: 'Monohulls & multi-hulls' },
  { label: 'Center Console', icon: '🎣', value: 'center_console',desc: 'Classic offshore design' },
  { label: 'Pontoon',        icon: '🛥️', value: 'pontoon',       desc: 'Perfect for families' },
  { label: 'Catamaran',      icon: '🌊', value: 'catamaran',     desc: 'Stability & comfort' },
  { label: 'Fishing Boats',  icon: '🐟', value: 'fishing',       desc: 'Built for the catch' },
  { label: 'Bass Boats',     icon: '🏆', value: 'bass',          desc: 'Tournament-ready' },
  { label: 'PWC / Jet Ski',  icon: '💨', value: 'pwc',           desc: 'Personal watercraft' },
]

export default async function HomePage() {
  const listings = await getFeaturedListings()

  return (
    <>
      <Header />

      {/* ─────────────────── HERO ─────────────────── */}
      <section style={{
        background: 'linear-gradient(160deg, #0a2240 0%, #0d2b4b 45%, #0f3460 100%)',
        padding: '68px 24px 0',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* decorative circles */}
        <div style={{ position: 'absolute', top: -80, right: -80, width: 400, height: 400, borderRadius: '50%', background: 'rgba(77,214,200,0.05)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: 60, left: -60, width: 280, height: 280, borderRadius: '50%', background: 'rgba(77,214,200,0.04)', pointerEvents: 'none' }} />

        <div style={{ position: 'relative', maxWidth: 860, margin: '0 auto', textAlign: 'center' }}>
          <h1 style={{ color: '#ffffff', fontSize: 'clamp(30px, 4.5vw, 52px)', fontWeight: 900, lineHeight: 1.12, marginBottom: 14, letterSpacing: -1.5 }}>
            The smarter way to<br />
            <span style={{ color: '#4dd6c8' }}>buy and sell boats</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.68)', fontSize: 18, marginBottom: 36, lineHeight: 1.5 }}>
            Verified specs · Real history · No surprises
          </p>

          {/* ── Search Card ── */}
          <div style={{
            background: '#ffffff',
            borderRadius: 14,
            padding: '20px 20px 14px',
            boxShadow: '0 12px 60px rgba(0,0,0,0.35)',
            maxWidth: 860,
            margin: '0 auto'
          }}>
            <form action="/boats" method="get">
              {/* Row 1: selects */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 10, marginBottom: 10 }}>
                {[
                  { name: 'type', label: 'Boat Type', options: [
                    ['','All Types'], ['powerboat','Powerboat'], ['sailboat','Sailboat'],
                    ['center_console','Center Console'], ['pontoon','Pontoon'],
                    ['catamaran','Catamaran'], ['fishing','Fishing'], ['bass','Bass Boat'], ['pwc','Jet Ski / PWC']
                  ]},
                  { name: 'make', label: 'Make', options: [
                    ['','All Makes'], ['sea_ray','Sea Ray'], ['boston_whaler','Boston Whaler'],
                    ['yamaha','Yamaha'], ['bayliner','Bayliner'], ['grady_white','Grady-White'],
                    ['malibu','Malibu'], ['mastercraft','MasterCraft'], ['other','Other']
                  ]},
                  { name: 'condition', label: 'Condition', options: [['','New & Used'],['used','Used'],['new','New']] },
                  { name: 'length', label: 'Length', options: [
                    ['','Any Length'], ['under25','Under 25 ft'], ['25to35','25–35 ft'],
                    ['35to50','35–50 ft'], ['over50','50 ft+']
                  ]},
                  { name: 'price', label: 'Price Range', options: [
                    ['','Any Price'], ['under25k','Under $25k'], ['25to75k','$25k–$75k'],
                    ['75to150k','$75k–$150k'], ['over150k','$150k+']
                  ]},
                ].map(({ name, label, options }) => (
                  <div key={name}>
                    <label style={{ fontSize: 11, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: 0.5, display: 'block', marginBottom: 4 }}>{label}</label>
                    <select name={name} style={{
                      width: '100%',
                      padding: '10px 10px',
                      border: '1.5px solid #e2e8f0',
                      borderRadius: 8,
                      fontSize: 14,
                      color: '#1e293b',
                      background: '#fff',
                      appearance: 'auto'
                    }}>
                      {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                    </select>
                  </div>
                ))}
              </div>

              {/* Row 2: ZIP + radius + button */}
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-end' }}>
                <div style={{ flex: '1 1 180px' }}>
                  <label style={{ fontSize: 11, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: 0.5, display: 'block', marginBottom: 4 }}>ZIP / City</label>
                  <input name="location" type="text" placeholder="e.g. 33101 or Fort Lauderdale"
                    style={{ width: '100%', padding: '10px 12px', border: '1.5px solid #e2e8f0', borderRadius: 8, fontSize: 14, color: '#1e293b', outline: 'none', boxSizing: 'border-box' as const }} />
                </div>
                <div style={{ flex: '0 0 140px' }}>
                  <label style={{ fontSize: 11, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: 0.5, display: 'block', marginBottom: 4 }}>Radius</label>
                  <select name="radius" style={{ width: '100%', padding: '10px 10px', border: '1.5px solid #e2e8f0', borderRadius: 8, fontSize: 14, color: '#1e293b', background: '#fff' }}>
                    {[['','Any distance'],['50','50 mi'],['100','100 mi'],['250','250 mi'],['500','500 mi']].map(([v,l]) => <option key={v} value={v}>{l}</option>)}
                  </select>
                </div>
                <button type="submit" style={{
                  flex: '0 0 auto',
                  background: '#4dd6c8',
                  color: '#0d2b4b',
                  border: 'none',
                  padding: '11px 36px',
                  borderRadius: 8,
                  fontSize: 16,
                  fontWeight: 800,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  boxShadow: '0 3px 12px rgba(77,214,200,0.4)',
                  letterSpacing: -0.2,
                  alignSelf: 'flex-end',
                  height: 43
                }}>Search</button>
              </div>
            </form>

            {/* ── Quick-type links ── */}
            <div style={{ borderTop: '1px solid #f1f5f9', marginTop: 14, paddingTop: 12, display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: 'center' }}>
              {BOAT_TYPES.map(t => (
                <a key={t.value} href={`/boats?type=${t.value}`} style={{
                  display: 'flex', alignItems: 'center', gap: 5,
                  padding: '5px 12px', borderRadius: 20,
                  fontSize: 13, fontWeight: 500,
                  color: '#0d2b4b', textDecoration: 'none',
                  background: '#f8fafc', border: '1px solid #e2e8f0',
                  transition: 'all 0.15s'
                }}>
                  <span style={{ fontSize: 14 }}>{t.icon}</span>
                  <span>{t.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* wave transition into light bg */}
        <div style={{ height: 60, marginTop: 40, background: '#f8fafc', clipPath: 'ellipse(55% 100% at 50% 100%)' }} />
      </section>

      {/* ─────────────────── STATS BAR ─────────────────── */}
      <section style={{ background: '#ffffff', borderBottom: '1px solid #e2e8f0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', justifyContent: 'center', flexWrap: 'wrap' }}>
          {[
            { icon: '🚢', stat: '500+', label: 'Active Listings' },
            { icon: '✅', stat: '100%', label: 'Verified Specs' },
            { icon: '💬', stat: 'Fast',  label: 'Seller Response' },
            { icon: '🆓', stat: 'Free',  label: 'To Browse & List' },
          ].map((s, i) => (
            <div key={i} style={{
              padding: '18px 36px',
              textAlign: 'center',
              borderRight: i < 3 ? '1px solid #f1f5f9' : 'none'
            }}>
              <div style={{ fontSize: 22, marginBottom: 2 }}>{s.icon}</div>
              <div style={{ fontSize: 20, fontWeight: 900, color: '#0d2b4b' }}>{s.stat}</div>
              <div style={{ fontSize: 12, color: '#64748b', fontWeight: 500 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────── BROWSE BY TYPE ─────────────────── */}
      <section style={{ background: '#f8fafc', padding: '60px 24px 40px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ marginBottom: 28 }}>
            <h2 style={{ fontSize: 28, fontWeight: 800, color: '#0d2b4b', marginBottom: 4 }}>Browse by Boat Type</h2>
            <p style={{ color: '#64748b', fontSize: 15 }}>Find exactly the kind of boat you&apos;re looking for</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 14 }}>
            {TYPE_TILES.map(t => (
              <a key={t.value} href={`/boats?type=${t.value}`} style={{ textDecoration: 'none' }}>
                <div style={{
                  background: '#ffffff',
                  borderRadius: 12,
                  border: '1.5px solid #e2e8f0',
                  padding: '22px 20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  transition: 'all 0.2s ease',
                  cursor: 'pointer',
                  boxShadow: '0 1px 4px rgba(0,0,0,0.05)'
                }} className="type-tile">
                  <div style={{ fontSize: 32, flexShrink: 0 }}>{t.icon}</div>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: '#0d2b4b' }}>{t.label}</div>
                    <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 2 }}>{t.desc}</div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────── FEATURED LISTINGS ─────────────────── */}
      <section style={{ background: '#ffffff', padding: '60px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 28, flexWrap: 'wrap', gap: 12 }}>
            <div>
              <h2 style={{ fontSize: 28, fontWeight: 800, color: '#0d2b4b', marginBottom: 4 }}>
                {listings.length > 0 ? 'Featured Listings' : 'Be the First to List'}
              </h2>
              <p style={{ color: '#64748b', fontSize: 15 }}>
                {listings.length > 0 ? 'Hand-picked boats from verified private sellers' : 'Free to list — your boat reaches thousands of buyers'}
              </p>
            </div>
            {listings.length > 0 && (
              <a href="/boats" style={{ color: '#0d2b4b', fontWeight: 700, fontSize: 14, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4 }}>
                View all listings <span style={{ color: '#4dd6c8' }}>→</span>
              </a>
            )}
          </div>

          {listings.length > 0 ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(272px, 1fr))', gap: 20 }}>
              {listings.map(listing => <ListingCard key={listing.id} listing={listing} />)}
            </div>
          ) : (
            <div style={{
              textAlign: 'center', padding: '72px 24px',
              background: '#f8fafc', borderRadius: 16, border: '2px dashed #e2e8f0'
            }}>
              <div style={{ fontSize: 64, marginBottom: 16 }}>⛵</div>
              <h3 style={{ fontSize: 22, fontWeight: 700, color: '#0d2b4b', marginBottom: 10 }}>No listings yet — be the first</h3>
              <p style={{ color: '#64748b', marginBottom: 28, fontSize: 15 }}>Takes less than 5 minutes. Free forever.</p>
              <a href="/sell" style={{ background: '#4dd6c8', color: '#0d2b4b', padding: '12px 32px', borderRadius: 8, textDecoration: 'none', fontWeight: 700, fontSize: 15 }}>List Your Boat Free</a>
            </div>
          )}

          {listings.length > 0 && (
            <div style={{ textAlign: 'center', marginTop: 40 }}>
              <a href="/boats" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#0d2b4b', color: '#fff', padding: '13px 36px', borderRadius: 8, textDecoration: 'none', fontWeight: 700, fontSize: 15 }}>
                View All Listings →
              </a>
            </div>
          )}
        </div>
      </section>

      {/* ─────────────────── HOW IT WORKS ─────────────────── */}
      <section style={{ background: '#f8fafc', padding: '60px 24px', borderTop: '1px solid #e2e8f0' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 44 }}>
            <h2 style={{ fontSize: 28, fontWeight: 800, color: '#0d2b4b', marginBottom: 8 }}>How It Works</h2>
            <p style={{ color: '#64748b', fontSize: 15 }}>Buying or selling — we make it simple</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 24 }}>
            {[
              { icon: '🔍', step: '1', title: 'Browse Verified Listings', desc: 'Every listing has specs verified from the owner\'s digital vessel record — make, model, engine, dimensions, and more.' },
              { icon: '💬', step: '2', title: 'Contact the Seller',        desc: 'Reach out directly through our secure inquiry system. Ask questions, schedule a showing, or make an offer.' },
              { icon: '✅', step: '3', title: 'Buy with Confidence',       desc: 'Verified history, real specs, no surprises. Know exactly what you\'re getting before you commit.' },
            ].map((s, i) => (
              <div key={i} style={{ background: '#fff', padding: '28px 28px', borderRadius: 14, border: '1.5px solid #e2e8f0', position: 'relative' }}>
                <div style={{ width: 36, height: 36, background: '#4dd6c8', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 16, color: '#0d2b4b', marginBottom: 16 }}>{s.step}</div>
                <div style={{ fontSize: 36, marginBottom: 12 }}>{s.icon}</div>
                <h3 style={{ fontSize: 17, fontWeight: 800, color: '#0d2b4b', marginBottom: 8 }}>{s.title}</h3>
                <p style={{ color: '#64748b', lineHeight: 1.65, fontSize: 14 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────── SELL CTA ─────────────────── */}
      <section style={{
        background: 'linear-gradient(135deg, #0d2b4b 0%, #0f3460 100%)',
        padding: '80px 24px',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: 660, margin: '0 auto' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 7,
            background: 'rgba(77,214,200,0.12)', border: '1px solid rgba(77,214,200,0.3)',
            borderRadius: 20, padding: '6px 16px', marginBottom: 24
          }}>
            <span style={{ color: '#4dd6c8', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5 }}>🚢 List Free · No Commission · Go Live Today</span>
          </div>
          <h2 style={{ color: '#ffffff', fontSize: 'clamp(26px, 4vw, 40px)', fontWeight: 900, marginBottom: 14, letterSpacing: -1, lineHeight: 1.15 }}>
            List Your Boat.<br />
            <span style={{ color: '#4dd6c8' }}>Reach Thousands of Buyers.</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 17, marginBottom: 36, lineHeight: 1.6 }}>
            Free to list. Verified specs. Serious buyers only.
          </p>

          {/* 3-step visual */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 0, marginBottom: 40, flexWrap: 'wrap' }}>
            {[
              { n: '1', label: 'Create listing', icon: '📝' },
              { n: '2', label: 'Add photos',     icon: '📸' },
              { n: '3', label: 'Go live',         icon: '🚀' },
            ].map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center' }}>
                <div style={{ textAlign: 'center', padding: '0 20px' }}>
                  <div style={{ width: 52, height: 52, background: 'rgba(77,214,200,0.15)', border: '2px solid rgba(77,214,200,0.4)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px', fontSize: 22 }}>{s.icon}</div>
                  <div style={{ color: '#4dd6c8', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5 }}>Step {s.n}</div>
                  <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: 13, fontWeight: 500, marginTop: 2 }}>{s.label}</div>
                </div>
                {i < 2 && <div style={{ color: 'rgba(77,214,200,0.4)', fontSize: 22, padding: '0 4px' }}>→</div>}
              </div>
            ))}
          </div>

          <a href="/sell" style={{
            background: '#4dd6c8',
            color: '#0d2b4b',
            padding: '16px 48px',
            borderRadius: 10,
            textDecoration: 'none',
            fontWeight: 900,
            fontSize: 17,
            display: 'inline-block',
            boxShadow: '0 6px 24px rgba(77,214,200,0.4)',
            letterSpacing: -0.3
          }}>List Your Boat Free →</a>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, marginTop: 14 }}>No credit card required · No hidden fees</p>
        </div>
      </section>

      {/* ─────────────────── WHY AYE AYE SKIPPER ─────────────────── */}
      <section style={{ background: '#fff', padding: '60px 24px', borderTop: '1px solid #e2e8f0' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <h2 style={{ fontSize: 26, fontWeight: 800, color: '#0d2b4b', marginBottom: 8 }}>Why AyeAyeSkipper Boats?</h2>
            <p style={{ color: '#64748b', fontSize: 15 }}>We built what Boat Trader and YachtWorld couldn&apos;t</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
            {[
              { icon: '✅', title: 'Verified Specs', desc: 'Specs pulled directly from the owner\'s digital vessel record — not self-reported.' },
              { icon: '🔒', title: 'No Spam',         desc: 'Serious inquiries only. Your contact info stays private until you respond.' },
              { icon: '🆓', title: 'Always Free',     desc: 'List your boat at zero cost. No listing fees, no commission, no surprises.' },
              { icon: '📱', title: 'Connected App',   desc: 'Linked to the AyeAyeSkipper marina app. Real boat records, real owners.' },
            ].map((f, i) => (
              <div key={i} style={{ padding: '22px 20px', background: '#f8fafc', borderRadius: 12, border: '1.5px solid #e2e8f0' }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{f.icon}</div>
                <div style={{ fontSize: 15, fontWeight: 800, color: '#0d2b4b', marginBottom: 6 }}>{f.title}</div>
                <div style={{ fontSize: 13, color: '#64748b', lineHeight: 1.6 }}>{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
