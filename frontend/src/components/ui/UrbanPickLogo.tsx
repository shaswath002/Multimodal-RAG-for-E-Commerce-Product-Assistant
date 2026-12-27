interface UrbanPickLogoProps {
  /** Compact mode fits inside the 60px header; full mode includes the tagline. */
  showTagline?: boolean
  size?: 'sm' | 'md' | 'lg'
}

export default function UrbanPickLogo({
  showTagline = false,
  size = 'md',
}: UrbanPickLogoProps) {
  const heightMap = { sm: 26, md: 32, lg: 40 }
  const iconH = heightMap[size]
  const fontSize = size === 'sm' ? '1.05rem' : size === 'lg' ? '1.55rem' : '1.25rem'

  return (
    <span
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        lineHeight: 1,
        userSelect: 'none',
      }}
    >
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: size === 'sm' ? '8px' : '10px',
        }}
      >
        {/* Shopping bag + speed lines + magnifying glass SVG */}
        <svg
          width={Math.round(iconH * 1.18)}
          height={iconH}
          viewBox="0 0 46 38"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="up-gold-grad" x1="0" y1="0" x2="46" y2="38" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f5dea8" />
              <stop offset="55%" stopColor="#e9cc8f" />
              <stop offset="100%" stopColor="#b89a4a" />
            </linearGradient>
            <linearGradient id="up-bag-grad" x1="12" y1="10" x2="42" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#26262a" />
              <stop offset="100%" stopColor="#141415" />
            </linearGradient>
          </defs>

          {/* Speed lines on the left */}
          <rect x="3" y="16" width="7" height="2.4" rx="1.2" fill="url(#up-gold-grad)" />
          <rect x="1" y="21.5" width="9" height="2.4" rx="1.2" fill="url(#up-gold-grad)" />
          <rect x="4.5" y="27" width="6" height="2.4" rx="1.2" fill="url(#up-gold-grad)" />

          {/* Bag handle */}
          <path
            d="M21 11V8.5C21 5.46243 23.4624 3 26.5 3C29.5376 3 32 5.46243 32 8.5V11"
            stroke="url(#up-gold-grad)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Bag body */}
          <path
            d="M14.5 11.5C14.65 10.65 15.38 10 16.25 10H36.75C37.62 10 38.35 10.65 38.5 11.5L41.6 31.2C41.85 32.82 40.6 34.3 38.96 34.3H14.04C12.4 34.3 11.15 32.82 11.4 31.2L14.5 11.5Z"
            fill="url(#up-bag-grad)"
            stroke="url(#up-gold-grad)"
            strokeWidth="1.8"
          />

          {/* Subtle golden left highlight edge */}
          <path
            d="M15.4 11.8L12.6 31.2C12.48 32.02 13.12 32.8 13.95 32.8H16.2L17.8 11.8H15.4Z"
            fill="url(#up-gold-grad)"
            opacity="0.22"
          />

          {/* Magnifying glass inside bag */}
          <circle
            cx="25.5"
            cy="21"
            r="5.2"
            stroke="#f5dea8"
            strokeWidth="2.2"
          />
          <path
            d="M29.4 24.9L33.2 28.7"
            stroke="#e9cc8f"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>

        {/* Vertical divider */}
        <span
          aria-hidden="true"
          style={{
            width: '1px',
            height: Math.round(iconH * 0.72),
            backgroundColor: 'rgba(233, 204, 143, 0.35)',
          }}
        />

        {/* Wordmark */}
        <span
          style={{
            fontFamily: 'Manrope, sans-serif',
            fontWeight: 800,
            fontSize,
            letterSpacing: '-0.02em',
            display: 'inline-flex',
            alignItems: 'baseline',
          }}
        >
          <span style={{ color: '#ffffff' }}>Urban</span>
          <span
            style={{
              background: 'linear-gradient(135deg, #f5dea8 0%, #e9cc8f 55%, #b89a4a 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Pick
          </span>
        </span>
      </span>

      {showTagline && (
        <span
          style={{
            marginTop: '6px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '0.62rem',
            fontWeight: 500,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'rgba(233, 204, 143, 0.85)',
          }}
        >
          <span style={{ width: 18, height: 1, backgroundColor: 'rgba(233, 204, 143, 0.45)' }} />
          <span>Search • Compare • Buy Smart</span>
          <span style={{ width: 18, height: 1, backgroundColor: 'rgba(233, 204, 143, 0.45)' }} />
        </span>
      )}
    </span>
  )
}
