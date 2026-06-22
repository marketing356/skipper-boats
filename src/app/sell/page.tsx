'use client'
import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { useRouter } from 'next/navigation'

type Step = 1 | 2 | 3 | 4

interface FormData {
  // Step 1
  title: string
  asking_price: string
  location_city: string
  location_state: string
  description: string
  seller_email: string
  // Step 2
  year: string
  make: string
  model: string
  length_ft: string
  beam_ft: string
  draft_ft: string
  engine_count: string
  engine_make: string
  engine_model: string
  horsepower_per_engine: string
  fuel_type: string
  hull_material: string
  asset_type: string
  // Step 3
  photos: string[]
}

const initialForm: FormData = {
  title: '', asking_price: '', location_city: '', location_state: '',
  description: '', seller_email: '', year: '', make: '', model: '',
  length_ft: '', beam_ft: '', draft_ft: '', engine_count: '', engine_make: '',
  engine_model: '', horsepower_per_engine: '', fuel_type: 'gasoline',
  hull_material: 'fiberglass', asset_type: 'powerboat', photos: []
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '11px 14px',
  border: '1.5px solid #e2e8f0',
  borderRadius: 8,
  fontSize: 15,
  color: '#1e293b',
  outline: 'none',
  fontFamily: 'inherit',
  boxSizing: 'border-box' as const
}

const labelStyle: React.CSSProperties = {
  fontSize: 13,
  fontWeight: 600,
  color: '#374151',
  display: 'block',
  marginBottom: 5
}

export default function SellPage() {
  const router = useRouter()
  const [step, setStep] = useState<Step>(1)
  const [form, setForm] = useState<FormData>(initialForm)
  const [photoUrl, setPhotoUrl] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const set = (field: keyof FormData, value: string | string[]) => {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  const addPhoto = () => {
    if (photoUrl.trim() && form.photos.length < 20) {
      set('photos', [...form.photos, photoUrl.trim()])
      setPhotoUrl('')
    }
  }

  const removePhoto = (i: number) => {
    set('photos', form.photos.filter((_, idx) => idx !== i))
  }

  const setHero = (i: number) => {
    const reordered = [form.photos[i], ...form.photos.filter((_, idx) => idx !== i)]
    set('photos', reordered)
  }

  async function handleSubmit() {
    if (!form.title || !form.seller_email) {
      setSubmitError('Title and email are required.')
      return
    }
    setSubmitting(true)
    setSubmitError('')
    try {
      const res = await fetch('/api/listings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || 'Failed to create listing')
      }
      const { id } = await res.json()
      router.push(`/boats/${id}`)
    } catch (e) {
      setSubmitError(e instanceof Error ? e.message : 'Something went wrong')
      setSubmitting(false)
    }
  }

  const steps = ['Basic Info', 'Vessel Specs', 'Photos', 'Review & Submit']

  return (
    <>
      <Header />

      {/* ── Sell Hero ── */}
      <section style={{ background: 'linear-gradient(160deg, #0a2240 0%, #0d2b4b 100%)', padding: '56px 24px 52px', textAlign: 'center' }}>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'rgba(77,214,200,0.12)', border: '1px solid rgba(77,214,200,0.3)', borderRadius: 20, padding: '5px 16px', marginBottom: 20 }}>
            <span style={{ color: '#4dd6c8', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5 }}>🚢 Free · No Commission · Live in Minutes</span>
          </div>
          <h1 style={{ color: '#fff', fontSize: 'clamp(26px, 4vw, 42px)', fontWeight: 900, lineHeight: 1.15, marginBottom: 12, letterSpacing: -1 }}>
            List Your Boat.<br />
            <span style={{ color: '#4dd6c8' }}>Reach Thousands of Buyers.</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.68)', fontSize: 17, marginBottom: 36, lineHeight: 1.5 }}>
            Free to list. Verified specs. Serious buyers only.
          </p>
          {/* 3-step visual */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 0, flexWrap: 'wrap' }}>
            {[{n:'1',label:'Create listing',icon:'📝'},{n:'2',label:'Add photos',icon:'📸'},{n:'3',label:'Go live',icon:'🚀'}].map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center' }}>
                <div style={{ textAlign: 'center', padding: '0 18px' }}>
                  <div style={{ width: 48, height: 48, background: 'rgba(77,214,200,0.15)', border: '2px solid rgba(77,214,200,0.35)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 7px', fontSize: 20 }}>{s.icon}</div>
                  <div style={{ color: '#4dd6c8', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5 }}>Step {s.n}</div>
                  <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: 13, fontWeight: 500, marginTop: 2 }}>{s.label}</div>
                </div>
                {i < 2 && <div style={{ color: 'rgba(77,214,200,0.35)', fontSize: 20 }}>→</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <main style={{ maxWidth: 720, margin: '0 auto', padding: '44px 24px' }}>
        {/* Step label */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <p style={{ color: '#64748b', fontSize: 15 }}>Complete the form below — your listing goes live immediately.</p>
        </div>

        {/* Step indicator */}
        <div style={{ display: 'flex', gap: 0, marginBottom: 40, background: '#f1f5f9', borderRadius: 12, overflow: 'hidden' }}>
          {steps.map((label, i) => {
            const s = (i + 1) as Step
            const isActive = step === s
            const isDone = step > s
            return (
              <div key={i} style={{
                flex: 1,
                padding: '14px 8px',
                textAlign: 'center',
                background: isActive ? '#0d2b4b' : isDone ? '#4dd6c8' : 'transparent',
                cursor: isDone ? 'pointer' : 'default',
                transition: 'background 0.2s'
              }} onClick={() => isDone && setStep(s)}>
                <div style={{ fontSize: 12, fontWeight: 700, color: isActive ? '#fff' : isDone ? '#0d2b4b' : '#64748b' }}>
                  {isDone ? '✓' : s}
                </div>
                <div style={{ fontSize: 12, fontWeight: 600, color: isActive ? '#4dd6c8' : isDone ? '#0d2b4b' : '#94a3b8', marginTop: 2 }}>
                  {label}
                </div>
              </div>
            )
          })}
        </div>

        <div style={{ background: '#fff', border: '1.5px solid #e2e8f0', borderRadius: 16, padding: 36 }}>

          {/* STEP 1 */}
          {step === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <h2 style={{ fontSize: 22, fontWeight: 800, color: '#0d2b4b', margin: 0 }}>Basic Information</h2>
              <div>
                <label style={labelStyle}>Listing Title *</label>
                <input style={inputStyle} value={form.title} onChange={e => set('title', e.target.value)} placeholder="e.g. 2019 Sea Ray 320 Sundancer" />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div>
                  <label style={labelStyle}>Asking Price (USD)</label>
                  <input style={inputStyle} type="number" value={form.asking_price} onChange={e => set('asking_price', e.target.value)} placeholder="e.g. 89500 (blank = Make Offer)" />
                </div>
                <div>
                  <label style={labelStyle}>Contact Email *</label>
                  <input style={inputStyle} type="email" value={form.seller_email} onChange={e => set('seller_email', e.target.value)} placeholder="you@example.com" />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div>
                  <label style={labelStyle}>City</label>
                  <input style={inputStyle} value={form.location_city} onChange={e => set('location_city', e.target.value)} placeholder="Fort Lauderdale" />
                </div>
                <div>
                  <label style={labelStyle}>State</label>
                  <input style={inputStyle} value={form.location_state} onChange={e => set('location_state', e.target.value)} placeholder="FL" maxLength={2} />
                </div>
              </div>
              <div>
                <label style={labelStyle}>Description</label>
                <textarea
                  style={{ ...inputStyle, resize: 'vertical' as const }}
                  rows={5}
                  value={form.description}
                  onChange={e => set('description', e.target.value)}
                  placeholder="Describe your boat — condition, features, recent service, why you're selling..."
                />
              </div>
              <button onClick={() => {
                if (!form.title || !form.seller_email) { alert('Title and email are required.'); return }
                setStep(2)
              }} style={{
                background: '#4dd6c8', color: '#0d2b4b', border: 'none',
                padding: '13px 24px', borderRadius: 8, fontSize: 16, fontWeight: 800, cursor: 'pointer'
              }}>Continue to Vessel Specs →</button>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <h2 style={{ fontSize: 22, fontWeight: 800, color: '#0d2b4b', margin: 0 }}>Vessel Specifications</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }}>
                <div>
                  <label style={labelStyle}>Year</label>
                  <input style={inputStyle} type="number" value={form.year} onChange={e => set('year', e.target.value)} placeholder="2019" />
                </div>
                <div>
                  <label style={labelStyle}>Make</label>
                  <input style={inputStyle} value={form.make} onChange={e => set('make', e.target.value)} placeholder="Sea Ray" />
                </div>
                <div>
                  <label style={labelStyle}>Model</label>
                  <input style={inputStyle} value={form.model} onChange={e => set('model', e.target.value)} placeholder="320 Sundancer" />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }}>
                <div>
                  <label style={labelStyle}>Length (ft)</label>
                  <input style={inputStyle} type="number" step="0.1" value={form.length_ft} onChange={e => set('length_ft', e.target.value)} placeholder="32" />
                </div>
                <div>
                  <label style={labelStyle}>Beam (ft)</label>
                  <input style={inputStyle} type="number" step="0.1" value={form.beam_ft} onChange={e => set('beam_ft', e.target.value)} placeholder="10.5" />
                </div>
                <div>
                  <label style={labelStyle}>Draft (ft)</label>
                  <input style={inputStyle} type="number" step="0.1" value={form.draft_ft} onChange={e => set('draft_ft', e.target.value)} placeholder="2.7" />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div>
                  <label style={labelStyle}>Engine Count</label>
                  <input style={inputStyle} type="number" value={form.engine_count} onChange={e => set('engine_count', e.target.value)} placeholder="2" />
                </div>
                <div>
                  <label style={labelStyle}>HP per Engine</label>
                  <input style={inputStyle} type="number" value={form.horsepower_per_engine} onChange={e => set('horsepower_per_engine', e.target.value)} placeholder="300" />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div>
                  <label style={labelStyle}>Engine Make</label>
                  <input style={inputStyle} value={form.engine_make} onChange={e => set('engine_make', e.target.value)} placeholder="Mercruiser" />
                </div>
                <div>
                  <label style={labelStyle}>Engine Model</label>
                  <input style={inputStyle} value={form.engine_model} onChange={e => set('engine_model', e.target.value)} placeholder="350 MAG" />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }}>
                <div>
                  <label style={labelStyle}>Fuel Type</label>
                  <select style={inputStyle} value={form.fuel_type} onChange={e => set('fuel_type', e.target.value)}>
                    <option value="gasoline">Gasoline</option>
                    <option value="diesel">Diesel</option>
                    <option value="electric">Electric</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Hull Material</label>
                  <select style={inputStyle} value={form.hull_material} onChange={e => set('hull_material', e.target.value)}>
                    <option value="fiberglass">Fiberglass</option>
                    <option value="aluminum">Aluminum</option>
                    <option value="steel">Steel</option>
                    <option value="wood">Wood</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Boat Type</label>
                  <select style={inputStyle} value={form.asset_type} onChange={e => set('asset_type', e.target.value)}>
                    <option value="powerboat">Powerboat</option>
                    <option value="sailboat">Sailboat</option>
                    <option value="pontoon">Pontoon</option>
                    <option value="center_console">Center Console</option>
                    <option value="catamaran">Catamaran</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'space-between' }}>
                <button onClick={() => setStep(1)} style={{ background: '#f1f5f9', color: '#64748b', border: 'none', padding: '12px 22px', borderRadius: 8, fontSize: 15, fontWeight: 700, cursor: 'pointer' }}>← Back</button>
                <button onClick={() => setStep(3)} style={{ background: '#4dd6c8', color: '#0d2b4b', border: 'none', padding: '12px 24px', borderRadius: 8, fontSize: 16, fontWeight: 800, cursor: 'pointer' }}>Continue to Photos →</button>
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <h2 style={{ fontSize: 22, fontWeight: 800, color: '#0d2b4b', margin: 0 }}>Add Photos</h2>
              <p style={{ color: '#64748b', fontSize: 14, margin: 0 }}>
                Paste image URLs (up to 20). The first photo will be the hero image. Click ⭐ to promote a photo to hero.
              </p>

              <div style={{ display: 'flex', gap: 10 }}>
                <input
                  style={{ ...inputStyle, flex: 1 }}
                  value={photoUrl}
                  onChange={e => setPhotoUrl(e.target.value)}
                  placeholder="https://example.com/boat-photo.jpg"
                  onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addPhoto())}
                />
                <button onClick={addPhoto} disabled={form.photos.length >= 20} style={{
                  background: '#4dd6c8', color: '#0d2b4b', border: 'none',
                  padding: '11px 20px', borderRadius: 8, fontSize: 15, fontWeight: 700, cursor: 'pointer', whiteSpace: 'nowrap'
                }}>Add Photo</button>
              </div>

              {form.photos.length > 0 && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 12 }}>
                  {form.photos.map((url, i) => (
                    <div key={i} style={{ position: 'relative', borderRadius: 8, overflow: 'hidden', border: i === 0 ? '2.5px solid #4dd6c8' : '1.5px solid #e2e8f0' }}>
                      <img src={url} alt={`Photo ${i + 1}`} style={{ width: '100%', height: 120, objectFit: 'cover', display: 'block' }}
                        onError={e => { (e.target as HTMLImageElement).style.background = '#f1f5f9' }} />
                      {i === 0 && (
                        <div style={{ position: 'absolute', top: 6, left: 6, background: '#4dd6c8', color: '#0d2b4b', fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 10 }}>HERO</div>
                      )}
                      <div style={{ position: 'absolute', top: 4, right: 4, display: 'flex', gap: 4 }}>
                        {i !== 0 && (
                          <button onClick={() => setHero(i)} title="Set as hero" style={{ background: 'rgba(255,255,255,0.9)', border: 'none', borderRadius: 6, padding: '3px 6px', cursor: 'pointer', fontSize: 13 }}>⭐</button>
                        )}
                        <button onClick={() => removePhoto(i)} style={{ background: 'rgba(255,255,255,0.9)', border: 'none', borderRadius: 6, padding: '3px 6px', cursor: 'pointer', fontSize: 13 }}>✕</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div style={{ display: 'flex', gap: 12, justifyContent: 'space-between', marginTop: 8 }}>
                <button onClick={() => setStep(2)} style={{ background: '#f1f5f9', color: '#64748b', border: 'none', padding: '12px 22px', borderRadius: 8, fontSize: 15, fontWeight: 700, cursor: 'pointer' }}>← Back</button>
                <button onClick={() => setStep(4)} style={{ background: '#4dd6c8', color: '#0d2b4b', border: 'none', padding: '12px 24px', borderRadius: 8, fontSize: 16, fontWeight: 800, cursor: 'pointer' }}>Review Listing →</button>
              </div>
            </div>
          )}

          {/* STEP 4 */}
          {step === 4 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <h2 style={{ fontSize: 22, fontWeight: 800, color: '#0d2b4b', margin: 0 }}>Review & Submit</h2>

              {/* Preview */}
              <div style={{ background: '#f8fafc', border: '1.5px solid #e2e8f0', borderRadius: 12, padding: 24 }}>
                {form.photos[0] && (
                  <img src={form.photos[0]} alt="Hero" style={{ width: '100%', height: 200, objectFit: 'cover', borderRadius: 8, marginBottom: 16, display: 'block' }} />
                )}
                <h3 style={{ fontSize: 22, fontWeight: 800, color: '#0d2b4b', margin: '0 0 8px' }}>{form.title || 'Untitled Listing'}</h3>
                <div style={{ fontSize: 24, fontWeight: 800, color: '#0d2b4b', marginBottom: 8 }}>
                  {form.asking_price ? `$${parseInt(form.asking_price).toLocaleString()}` : 'Make an Offer'}
                </div>
                {(form.location_city || form.location_state) && (
                  <div style={{ fontSize: 14, color: '#64748b', marginBottom: 8 }}>
                    📍 {[form.location_city, form.location_state].filter(Boolean).join(', ')}
                  </div>
                )}
                {form.description && (
                  <p style={{ fontSize: 14, color: '#374151', lineHeight: 1.6, marginTop: 12 }}>{form.description.slice(0, 200)}{form.description.length > 200 ? '...' : ''}</p>
                )}
                <div style={{ marginTop: 12, fontSize: 13, color: '#64748b' }}>
                  {[form.year, form.make, form.model].filter(Boolean).join(' ')} · {form.length_ft ? `${form.length_ft} ft` : ''} · {form.fuel_type}
                </div>
              </div>

              <div style={{ background: '#e8faf8', border: '1.5px solid #4dd6c8', borderRadius: 10, padding: '14px 18px', display: 'flex', gap: 10, alignItems: 'center' }}>
                <span style={{ fontSize: 20 }}>✅</span>
                <div>
                  <div style={{ fontWeight: 700, color: '#0d7a70', fontSize: 14 }}>Your listing will go live immediately</div>
                  <div style={{ color: '#0d7a70', fontSize: 13 }}>Free to list. No payment required. Cancel anytime by contacting support.</div>
                </div>
              </div>

              {submitError && (
                <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 8, padding: '12px 16px', fontSize: 14, color: '#dc2626' }}>
                  {submitError}
                </div>
              )}

              <div style={{ display: 'flex', gap: 12, justifyContent: 'space-between' }}>
                <button onClick={() => setStep(3)} style={{ background: '#f1f5f9', color: '#64748b', border: 'none', padding: '12px 22px', borderRadius: 8, fontSize: 15, fontWeight: 700, cursor: 'pointer' }}>← Back</button>
                <button onClick={handleSubmit} disabled={submitting} style={{
                  background: submitting ? '#94a3b8' : '#4dd6c8',
                  color: '#0d2b4b', border: 'none', padding: '14px 36px', borderRadius: 8,
                  fontSize: 17, fontWeight: 800, cursor: submitting ? 'not-allowed' : 'pointer'
                }}>
                  {submitting ? 'Submitting...' : '🚀 Publish Listing'}
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
