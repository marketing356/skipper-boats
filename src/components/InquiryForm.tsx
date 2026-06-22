'use client'
import { useState } from 'react'

interface Props {
  listingId: string
  askingPrice: number | null
}

export default function InquiryForm({ listingId, askingPrice }: Props) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email || !message) {
      setError('Email and message are required.')
      return
    }
    setStatus('sending')
    setError('')
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ listing_id: listingId, buyer_name: name, buyer_email: email, message })
      })
      if (!res.ok) throw new Error('Failed to send')
      setStatus('sent')
    } catch {
      setStatus('error')
      setError('Something went wrong. Please try again.')
    }
  }

  if (status === 'sent') {
    return (
      <div style={{
        background: '#fff',
        border: '1.5px solid #4dd6c8',
        borderRadius: 16,
        padding: 28,
        textAlign: 'center',
        boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
      }}>
        <div style={{ fontSize: 48, marginBottom: 12 }}>✅</div>
        <h3 style={{ fontSize: 20, fontWeight: 800, color: '#0d2b4b', marginBottom: 8 }}>Inquiry Sent!</h3>
        <p style={{ color: '#64748b', fontSize: 14, lineHeight: 1.6 }}>
          The seller will receive your message and follow up at your email address.
        </p>
      </div>
    )
  }

  return (
    <div style={{
      background: '#fff',
      border: '1.5px solid #e2e8f0',
      borderRadius: 16,
      padding: 28,
      boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
    }}>
      {askingPrice ? (
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 13, color: '#64748b', marginBottom: 2 }}>Asking Price</div>
          <div style={{ fontSize: 30, fontWeight: 900, color: '#0d2b4b' }}>${askingPrice.toLocaleString()}</div>
        </div>
      ) : (
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 18, fontWeight: 700, color: '#0d2b4b' }}>Make an Offer</div>
        </div>
      )}

      <div style={{ borderTop: '1.5px solid #f1f5f9', paddingTop: 20 }}>
        <h3 style={{ fontSize: 16, fontWeight: 800, color: '#0d2b4b', marginBottom: 16 }}>Contact the Seller</h3>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 4 }}>Your Name</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="John Smith"
              style={{
                width: '100%',
                padding: '10px 12px',
                border: '1.5px solid #e2e8f0',
                borderRadius: 8,
                fontSize: 14,
                color: '#1e293b',
                outline: 'none',
                boxSizing: 'border-box'
              }}
            />
          </div>

          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 4 }}>Your Email *</label>
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="john@example.com"
              style={{
                width: '100%',
                padding: '10px 12px',
                border: '1.5px solid #e2e8f0',
                borderRadius: 8,
                fontSize: 14,
                color: '#1e293b',
                outline: 'none',
                boxSizing: 'border-box'
              }}
            />
          </div>

          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 4 }}>Message *</label>
            <textarea
              required
              value={message}
              onChange={e => setMessage(e.target.value)}
              placeholder="Hi, I'm interested in this boat. Is it still available? I'd like to schedule a showing."
              rows={4}
              style={{
                width: '100%',
                padding: '10px 12px',
                border: '1.5px solid #e2e8f0',
                borderRadius: 8,
                fontSize: 14,
                color: '#1e293b',
                outline: 'none',
                resize: 'vertical',
                fontFamily: 'inherit',
                boxSizing: 'border-box'
              }}
            />
          </div>

          {error && (
            <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 8, padding: '8px 12px', fontSize: 13, color: '#dc2626' }}>
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'sending'}
            style={{
              background: status === 'sending' ? '#94a3b8' : '#4dd6c8',
              color: '#0d2b4b',
              border: 'none',
              padding: '13px 20px',
              borderRadius: 8,
              fontSize: 15,
              fontWeight: 800,
              cursor: status === 'sending' ? 'not-allowed' : 'pointer',
              width: '100%'
            }}
          >
            {status === 'sending' ? 'Sending...' : 'Send Inquiry'}
          </button>
        </form>

        <p style={{ fontSize: 12, color: '#94a3b8', textAlign: 'center', marginTop: 12, lineHeight: 1.5 }}>
          Your message goes directly to the seller. We never share your info with third parties.
        </p>
      </div>
    </div>
  )
}
