export default function Footer() {
  return (
    <footer style={{ background: '#0d2b4b', color: 'rgba(255,255,255,0.7)', padding: '48px 24px 32px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 32, marginBottom: 40 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <div style={{ width: 32, height: 32, background: '#4dd6c8', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>⚓</div>
              <div>
                <div style={{ color: '#fff', fontWeight: 800, fontSize: 16 }}>AyeAyeSkipper</div>
                <div style={{ color: '#4dd6c8', fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5 }}>Boats Marketplace</div>
              </div>
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.6, maxWidth: 280 }}>
              The smarter way to buy and sell boats. Verified specs, real history, no surprises.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 48 }}>
            <div>
              <div style={{ color: '#fff', fontWeight: 700, fontSize: 13, marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.5 }}>Marketplace</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <a href="/boats" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: 14 }}>Browse Boats</a>
                <a href="/sell" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: 14 }}>Sell Your Boat</a>
              </div>
            </div>
            <div>
              <div style={{ color: '#fff', fontWeight: 700, fontSize: 13, marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.5 }}>Company</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <a href="https://ayeayeskipper.com" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: 14 }}>AyeAyeSkipper App</a>
                <a href="mailto:hello@ayeayeskipper.com" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: 14 }}>Contact Us</a>
              </div>
            </div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 24, fontSize: 13, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <span>© {new Date().getFullYear()} AyeAyeSkipper. All rights reserved.</span>
          <span>Free to list · Verified specs · Secure inquiries</span>
        </div>
      </div>
    </footer>
  )
}
