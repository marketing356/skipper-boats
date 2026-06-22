'use client'
import { useState } from 'react'
import { ListingPhoto } from '@/lib/types'

interface Props {
  photos: ListingPhoto[]
  title: string
}

export default function PhotoGallery({ photos, title }: Props) {
  const [activeIndex, setActiveIndex] = useState(0)

  if (photos.length === 0) {
    return (
      <div style={{
        height: 480,
        background: 'linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%)',
        borderRadius: 16,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 80,
        border: '1.5px solid #e2e8f0'
      }}>⛵</div>
    )
  }

  const active = photos[activeIndex]

  return (
    <div>
      {/* Hero Photo */}
      <div style={{
        height: 480,
        borderRadius: 16,
        overflow: 'hidden',
        border: '1.5px solid #e2e8f0',
        background: '#e2e8f0',
        position: 'relative'
      }}>
        <img
          src={active.url}
          alt={`${title} — photo ${activeIndex + 1}`}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none'
          }}
        />
        {photos.length > 1 && (
          <div style={{ position: 'absolute', bottom: 16, right: 16, background: 'rgba(0,0,0,0.6)', color: '#fff', fontSize: 13, padding: '4px 12px', borderRadius: 20 }}>
            {activeIndex + 1} / {photos.length}
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {photos.length > 1 && (
        <div style={{ display: 'flex', gap: 10, marginTop: 12, overflowX: 'auto', paddingBottom: 4 }}>
          {photos.map((photo, i) => (
            <button
              key={photo.id}
              onClick={() => setActiveIndex(i)}
              className="photo-thumb"
              style={{
                flex: '0 0 88px',
                height: 66,
                borderRadius: 8,
                overflow: 'hidden',
                border: i === activeIndex ? '2.5px solid #4dd6c8' : '2px solid #e2e8f0',
                cursor: 'pointer',
                padding: 0,
                background: '#e2e8f0',
                opacity: i === activeIndex ? 1 : 0.75,
                transition: 'all 0.15s'
              }}
            >
              <img
                src={photo.url}
                alt={`Thumbnail ${i + 1}`}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
