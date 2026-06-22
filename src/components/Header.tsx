export default function Header() {
  return (
    <header style={{
      background: '#0d2b4b',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      boxShadow: '0 2px 10px rgba(0,0,0,0.25)'
    }}>
      <div style={{
        maxWidth: 1280,
        margin: '0 auto',
        padding: '0 24px',
        height: 64,
        display: 'flex',
        alignItems: 'center',
        gap: 40
      }}>
        {/* Logo */}
        <a href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', flexShrink: 0 }}>
          <div style={{
            width: 36,
            height: 36,
            background: '#4dd6c8',
            borderRadius: 8,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 20,
            flexShrink: 0
          }}>⚓</div>
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
            <span style={{ color: '#ffffff', fontWeight: 800, fontSize: 15, letterSpacing: -0.3 }}>AyeAyeSkipper</span>
            <span style={{ color: '#4dd6c8', fontWeight: 500, fontSize: 10, letterSpacing: 1, textTransform: 'uppercase' }}>Boats</span>
          </div>
        </a>

        {/* Center Nav */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: 4, flex: 1 }}>
          <a href="/boats" style={{
            color: 'rgba(255,255,255,0.82)',
            textDecoration: 'none',
            fontSize: 14,
            fontWeight: 500,
            padding: '6px 14px',
            borderRadius: 6,
            transition: 'color 0.15s, background 0.15s',
            whiteSpace: 'nowrap'
          }}>Boats For Sale</a>
          <div style={{ position: 'relative', display: 'inline-block' }} className="nav-dropdown">
            <a href="/boats" style={{
              color: 'rgba(255,255,255,0.82)',
              textDecoration: 'none',
              fontSize: 14,
              fontWeight: 500,
              padding: '6px 14px',
              borderRadius: 6,
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              whiteSpace: 'nowrap'
            }}>
              Boat Types
              <span style={{ fontSize: 10, opacity: 0.6 }}>▾</span>
            </a>
          </div>
        </nav>

        {/* Right Nav */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
          <a href="/sell" style={{
            color: 'rgba(255,255,255,0.82)',
            textDecoration: 'none',
            fontSize: 14,
            fontWeight: 600,
            padding: '6px 14px',
            borderRadius: 6,
            whiteSpace: 'nowrap'
          }}>Sell Your Boat</a>
          <a href="/sell" style={{
            background: '#4dd6c8',
            color: '#0d2b4b',
            padding: '9px 22px',
            borderRadius: 8,
            textDecoration: 'none',
            fontSize: 14,
            fontWeight: 800,
            whiteSpace: 'nowrap',
            boxShadow: '0 2px 8px rgba(77,214,200,0.35)',
            letterSpacing: -0.1
          }}>List Your Boat →</a>
        </nav>
      </div>
    </header>
  )
}
