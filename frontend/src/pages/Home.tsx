import { BarChart2, ExternalLink, Zap } from 'lucide-react'
import SearchBar from '../components/search/SearchBar'
import HomeRecommendations from '../components/home/HomeRecommendations'
import HomeTrending from '../components/home/HomeTrending'

const TRUST = [
  { Icon: BarChart2, label: 'Compare store prices' },
  { Icon: BarChart2, label: 'Price history' },
  { Icon: ExternalLink, label: 'Direct links to stores' },
  { Icon: Zap, label: 'Smart recommendations' },
]

export default function Home() {
  return (
    <div>
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section
        style={{ backgroundColor: 'var(--ink-900)', paddingBottom: '72px' }}
        aria-label="Hero"
      >
        <div className="container" style={{ paddingTop: '72px', textAlign: 'center' }}>
          <p
            className="eyebrow"
            style={{
              color: 'var(--champagne)',
              marginBottom: '1rem',
              letterSpacing: '0.22em',
            }}
          >
            Ask. Show. Discover.
          </p>

          <h1
            className="font-display"
            style={{
              color: 'var(--on-dark)',
              fontSize: 'clamp(2.4rem, 5.5vw, 4rem)',
              lineHeight: 1.1,
              fontWeight: 400,
              marginBottom: '2.5rem',
            }}
          >
            The whole market, one smart search.
          </h1>

          <div style={{ maxWidth: 760, margin: '0 auto' }}>
            <SearchBar dark />
          </div>
        </div>
      </section>

      {/* ── Personalized recommendations / Good deals ─────────────── */}
      <HomeRecommendations />

      {/* ── Trending now ─────────────────────────────────────────── */}
      <HomeTrending />

      {/* ── Trust row ────────────────────────────────────────────── */}
      <section
        style={{
          backgroundColor: 'var(--paper)',
          borderTop: '1px solid var(--line)',
          borderBottom: '1px solid var(--line)',
          padding: '32px 0',
        }}
        aria-label="Why UrbanPick"
      >
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '24px',
          }}
        >
          {TRUST.map(({ Icon, label }) => (
            <div
              key={label}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '10px',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 'var(--r-pill)',
                  backgroundColor: 'var(--tile)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--champagne-deep)',
                }}
              >
                <Icon size={20} strokeWidth={1.5} />
              </div>
              <p style={{ fontSize: '0.82rem', fontWeight: 500, color: 'var(--text)' }}>{label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
