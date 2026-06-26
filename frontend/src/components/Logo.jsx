const Logo = ({ className = "" }) => {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* 3D Metallic Red Logo */}
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: "#DC2626", stopOpacity: 1 }} />
          <stop offset="50%" style={{ stopColor: "#EF4444", stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: "#7F1D1D", stopOpacity: 1 }} />
        </linearGradient>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="2" dy="4" stdDeviation="3" floodOpacity="0.3" />
        </filter>
      </defs>
      
      {/* Main shape - 3D cube effect */}
      <rect x="10" y="10" width="80" height="80" rx="15" fill="url(#logoGradient)" filter="url(#shadow)" />
      
      {/* Text */}
      <text
        x="50"
        y="65"
        textAnchor="middle"
        fontFamily="Outfit, sans-serif"
        fontWeight="900"
        fontSize="36"
        fill="white"
      >
        OFX
      </text>
      
      {/* Shine effect */}
      <ellipse cx="30" cy="30" rx="15" ry="10" fill="white" opacity="0.2" />
    </svg>
  )
}

export default Logo
