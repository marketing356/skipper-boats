import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function NotFound() {
  return (
    <>
      <Header />
      <main style={{ maxWidth: 600, margin: '0 auto', padding: '100px 24px', textAlign: 'center' }}>
        <div style={{ fontSize: 80, marginBottom: 24 }}>🔍</div>
        <h1 style={{ fontSize: 32, fontWeight: 900, color: '#0d2b4b', marginBottom: 12 }}>Listing Not Found</h1>
        <p style={{ color: '#64748b', fontSize: 16, marginBottom: 32, lineHeight: 1.6 }}>
          This listing may have been sold or removed by the seller.
        </p>
        <a href="/boats" style={{
          background: '#4dd6c8',
          color: '#0d2b4b',
          padding: '13px 32px',
          borderRadius: 8,
          textDecoration: 'none',
          fontWeight: 700,
          fontSize: 16,
          display: 'inline-block'
        }}>Browse All Boats</a>
      </main>
      <Footer />
    </>
  )
}
