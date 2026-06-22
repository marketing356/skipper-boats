export default function Header() {
  return (
    <header style={{
      background: '#0d2b4b',
      padding: '0 24px',
      height: 64,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
    }}>
      <a href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
        <div style={{
          width: 36,
          height: 36,
          background: '#4dd6c8',
          borderRadius: 8,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 20
        }}>⚓</div>
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
          <span style={{ color: '#ffffff', fontWeight: 800, fontSize: 16, letterSpacing: -0.5 }}>AyeAyeSkipper</span>
          <span style={{ color: '#4dd6c8', fontWeight: 500, fontSize: 12, letterSpacing: 0.5, textTransform: 'uppercase' }}>Boats Marketplace</span>
        </div>
      </a>
      <nav style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
        <a href="/boats" style={{
          color: 'rgba(255,255,255,0.8)',
          textDecoration: 'none',
          fontSize: 14,
          fontWeight: 500,
          transition: 'color 0.2s'
        }}>Browse Boats</a>
        <a href="/sell" style={{
          background: '#4dd6c8',
          color: '#0d2b4b',
          padding: '9px 22px',
          borderRadius: 8,
          textDecoration: 'none',
          fontSize: 14,
          fontWeight: 700,
          transition: 'background 0.2s'
        }}>Sell Your Boat</a>
      </nav>
    </header>
  )
}
