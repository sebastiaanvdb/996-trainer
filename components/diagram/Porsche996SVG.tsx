'use client'

import { SystemId } from '@/lib/types'

interface Props {
  activeSystem: SystemId | null
  onSystemClick: (id: SystemId) => void
  systemColors: Record<SystemId, string>
}

/**
 * Stylised blueprint line-art of a Porsche 996 (side profile).
 * All shapes are schematic / illustrative — not traced from copyrighted material.
 * Clickable <g> regions map to each CarSystem.
 */
export default function Porsche996SVG({ activeSystem, onSystemClick, systemColors }: Props) {
  const isActive = (id: SystemId) => activeSystem === id

  const regionStyle = (id: SystemId) => ({
    cursor: 'pointer' as const,
    opacity: activeSystem && !isActive(id) ? 0.4 : 1,
    transition: 'opacity 0.2s',
  })

  const fillColor = (id: SystemId) =>
    isActive(id) ? systemColors[id] : '#1B4F8A'

  const fillOpacity = (id: SystemId) =>
    isActive(id) ? 0.25 : 0.08

  return (
    <svg
      viewBox="0 0 900 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      style={{ fontFamily: 'Space Mono, monospace' }}
    >
      {/* ── Background annotation lines ── */}
      <line x1="0" y1="280" x2="900" y2="280" stroke="#1B4F8A" strokeWidth="0.4" strokeDasharray="6 4" opacity="0.3" />
      <line x1="0" y1="60"  x2="900" y2="60"  stroke="#1B4F8A" strokeWidth="0.4" strokeDasharray="6 4" opacity="0.2" />

      {/* ── Ground reference ── */}
      <line x1="60" y1="295" x2="840" y2="295" stroke="#1B4F8A" strokeWidth="0.75" />
      {/* Hatch marks */}
      {Array.from({ length: 26 }).map((_, i) => (
        <line key={i} x1={60 + i * 30} y1="295" x2={50 + i * 30} y2="305"
          stroke="#1B4F8A" strokeWidth="0.5" opacity="0.4" />
      ))}

      {/* ══════════════════════════════════════════
          BODY OUTLINE — 996 side silhouette
          Rear-engine, rear-wheel, 2-door coupé
      ══════════════════════════════════════════ */}

      {/* Main body path */}
      <path
        d="
          M 120 275
          L 100 272
          L  88 255
          L  85 235
          L  90 210
          L 110 190
          L 140 180
          L 190 162
          L 240 145
          L 310 130
          L 380 118
          L 440 112
          L 500 110
          L 560 112
          L 610 118
          L 650 128
          L 680 140
          L 705 158
          L 720 175
          L 730 190
          L 745 200
          L 760 205
          L 790 210
          L 810 218
          L 820 230
          L 820 252
          L 812 268
          L 790 276
          L 700 278
          L 300 278
          L 190 276
          Z
        "
        stroke="#6B9EBF"
        strokeWidth="1.5"
        fill="rgba(11,25,55,0.6)"
      />

      {/* Windscreen / greenhouse */}
      <path
        d="
          M 310 130
          L 290 175
          L 290 205
          L 540 205
          L 560 175
          L 600 135
          L 560 112
          L 500 110
          L 440 112
          L 380 118
          Z
        "
        stroke="#1B4F8A"
        strokeWidth="1"
        fill="rgba(27,79,138,0.2)"
      />

      {/* A-pillar */}
      <line x1="310" y1="130" x2="290" y2="205" stroke="#6B9EBF" strokeWidth="1.2" />
      {/* C-pillar */}
      <line x1="600" y1="135" x2="540" y2="205" stroke="#6B9EBF" strokeWidth="1.2" />

      {/* Door line */}
      <path
        d="M 310 205 L 310 270"
        stroke="#1B4F8A" strokeWidth="0.75" strokeDasharray="3 2"
      />
      <path
        d="M 540 205 L 540 270"
        stroke="#1B4F8A" strokeWidth="0.75" strokeDasharray="3 2"
      />

      {/* Door handle — front */}
      <rect x="355" y="235" width="40" height="6" rx="3"
        stroke="#1B4F8A" strokeWidth="0.75" fill="rgba(27,79,138,0.2)" />
      {/* Door handle — rear (virtual, 996 is 2-door) */}
      <rect x="470" y="235" width="40" height="6" rx="3"
        stroke="#1B4F8A" strokeWidth="0.75" fill="rgba(27,79,138,0.2)" />

      {/* Rear spoiler */}
      <path
        d="M 710 158 L 730 148 L 760 150 L 760 160 L 730 162 Z"
        stroke="#6B9EBF" strokeWidth="1"
        fill="rgba(27,79,138,0.15)"
      />

      {/* Front bumper detail */}
      <path
        d="M 88 255 L 95 258 L 140 260 L 148 265"
        stroke="#6B9EBF" strokeWidth="0.8"
      />
      {/* Front air intake */}
      <rect x="95" y="258" width="42" height="10" rx="1"
        stroke="#1B4F8A" strokeWidth="0.6" fill="rgba(27,79,138,0.15)" />

      {/* Rear bumper / diffuser */}
      <path
        d="M 790 276 L 820 272 L 830 260 L 825 245"
        stroke="#6B9EBF" strokeWidth="0.8"
      />
      <rect x="790" y="262" width="32" height="10" rx="1"
        stroke="#1B4F8A" strokeWidth="0.6" fill="rgba(27,79,138,0.15)" />

      {/* Side sill */}
      <path
        d="M 148 275 Q 450 280 790 275"
        stroke="#1B4F8A" strokeWidth="0.75" strokeDasharray="2 2"
      />

      {/* ══════════════════════════════════════════
          WHEELS
      ══════════════════════════════════════════ */}

      {/* Front wheel */}
      <g>
        <circle cx="200" cy="275" r="52" stroke="#6B9EBF" strokeWidth="1.5" fill="rgba(7,13,26,0.8)" />
        <circle cx="200" cy="275" r="42" stroke="#1B4F8A" strokeWidth="0.75" fill="none" />
        {/* Spokes */}
        {[0,60,120,180,240,300].map((deg) => (
          <line key={deg}
            x1={200 + 10 * Math.cos(deg * Math.PI / 180)}
            y1={275 + 10 * Math.sin(deg * Math.PI / 180)}
            x2={200 + 40 * Math.cos(deg * Math.PI / 180)}
            y2={275 + 40 * Math.sin(deg * Math.PI / 180)}
            stroke="#1B4F8A" strokeWidth="1.5"
          />
        ))}
        <circle cx="200" cy="275" r="10" stroke="#6B9EBF" strokeWidth="1" fill="rgba(27,79,138,0.3)" />
        <circle cx="200" cy="275" r="3"  fill="#6B9EBF" />
      </g>

      {/* Rear wheel */}
      <g>
        <circle cx="700" cy="275" r="54" stroke="#6B9EBF" strokeWidth="1.5" fill="rgba(7,13,26,0.8)" />
        <circle cx="700" cy="275" r="44" stroke="#1B4F8A" strokeWidth="0.75" fill="none" />
        {[0,60,120,180,240,300].map((deg) => (
          <line key={deg}
            x1={700 + 10 * Math.cos(deg * Math.PI / 180)}
            y1={275 + 10 * Math.sin(deg * Math.PI / 180)}
            x2={700 + 42 * Math.cos(deg * Math.PI / 180)}
            y2={275 + 42 * Math.sin(deg * Math.PI / 180)}
            stroke="#1B4F8A" strokeWidth="1.5"
          />
        ))}
        <circle cx="700" cy="275" r="10" stroke="#6B9EBF" strokeWidth="1" fill="rgba(27,79,138,0.3)" />
        <circle cx="700" cy="275" r="3"  fill="#6B9EBF" />
      </g>

      {/* ══════════════════════════════════════════
          CLICKABLE SYSTEM REGIONS
          Each region has a semi-transparent fill
          + invisible larger hit-area rect
      ══════════════════════════════════════════ */}

      {/* ENGINE — rear of car (flat-six lives behind rear axle) */}
      <g
        id="region-engine"
        style={regionStyle('engine')}
        onClick={() => onSystemClick('engine')}
      >
        <rect x="690" y="195" width="120" height="65"
          fill={fillColor('engine')} fillOpacity={fillOpacity('engine')}
          stroke={isActive('engine') ? systemColors.engine : '#1B4F8A'}
          strokeWidth={isActive('engine') ? 1.5 : 0.75}
          strokeDasharray={isActive('engine') ? '0' : '3 2'}
        />
        <text x="750" y="220" textAnchor="middle" fill={fillColor('engine')}
          fontSize="8" letterSpacing="1.5" opacity="0.9">ENGINE</text>
        <text x="750" y="230" textAnchor="middle" fill={fillColor('engine')}
          fontSize="7" opacity="0.6">M96 · 3.6L</text>
        {/* Callout dot */}
        <circle cx="750" cy="245" r="3" fill={fillColor('engine')} opacity="0.8" />
      </g>

      {/* COOLING */}
      <g
        id="region-cooling"
        style={regionStyle('cooling')}
        onClick={() => onSystemClick('cooling')}
      >
        <rect x="740" y="155" width="65" height="38"
          fill={fillColor('cooling')} fillOpacity={fillOpacity('cooling')}
          stroke={isActive('cooling') ? systemColors.cooling : '#1B4F8A'}
          strokeWidth={isActive('cooling') ? 1.5 : 0.75}
          strokeDasharray={isActive('cooling') ? '0' : '3 2'}
        />
        <text x="772" y="172" textAnchor="middle" fill={fillColor('cooling')}
          fontSize="7" letterSpacing="1.2" opacity="0.9">COOLING</text>
        <circle cx="772" cy="182" r="2.5" fill={fillColor('cooling')} opacity="0.8" />
      </g>

      {/* LUBRICATION */}
      <g
        id="region-lubrication"
        style={regionStyle('lubrication')}
        onClick={() => onSystemClick('lubrication')}
      >
        <rect x="690" y="255" width="80" height="18"
          fill={fillColor('lubrication')} fillOpacity={fillOpacity('lubrication')}
          stroke={isActive('lubrication') ? systemColors.lubrication : '#1B4F8A'}
          strokeWidth={isActive('lubrication') ? 1.5 : 0.75}
          strokeDasharray={isActive('lubrication') ? '0' : '3 2'}
        />
        <text x="730" y="268" textAnchor="middle" fill={fillColor('lubrication')}
          fontSize="7" letterSpacing="1" opacity="0.9">OIL SYS</text>
      </g>

      {/* BRAKES — callout near wheels */}
      <g
        id="region-brakes"
        style={regionStyle('brakes')}
        onClick={() => onSystemClick('brakes')}
      >
        {/* Front brake */}
        <circle cx="200" cy="275" r="30"
          fill={fillColor('brakes')} fillOpacity={fillOpacity('brakes') * 0.5}
          stroke={isActive('brakes') ? systemColors.brakes : '#1B4F8A'}
          strokeWidth={isActive('brakes') ? 1.5 : 0.75}
          strokeDasharray={isActive('brakes') ? '0' : '4 3'}
        />
        {/* Rear brake */}
        <circle cx="700" cy="275" r="32"
          fill={fillColor('brakes')} fillOpacity={fillOpacity('brakes') * 0.5}
          stroke={isActive('brakes') ? systemColors.brakes : '#1B4F8A'}
          strokeWidth={isActive('brakes') ? 1.5 : 0.75}
          strokeDasharray={isActive('brakes') ? '0' : '4 3'}
        />
        <text x="200" y="310" textAnchor="middle" fill={fillColor('brakes')}
          fontSize="7" letterSpacing="1" opacity="0.9">BRAKE</text>
        <text x="700" y="312" textAnchor="middle" fill={fillColor('brakes')}
          fontSize="7" letterSpacing="1" opacity="0.9">BRAKE</text>
      </g>

      {/* SUSPENSION */}
      <g
        id="region-suspension"
        style={regionStyle('suspension')}
        onClick={() => onSystemClick('suspension')}
      >
        {/* Front strut area */}
        <rect x="150" y="230" width="80" height="30"
          fill={fillColor('suspension')} fillOpacity={fillOpacity('suspension')}
          stroke={isActive('suspension') ? systemColors.suspension : '#1B4F8A'}
          strokeWidth={isActive('suspension') ? 1.5 : 0.75}
          strokeDasharray={isActive('suspension') ? '0' : '3 2'}
        />
        {/* Rear strut area */}
        <rect x="650" y="230" width="70" height="30"
          fill={fillColor('suspension')} fillOpacity={fillOpacity('suspension')}
          stroke={isActive('suspension') ? systemColors.suspension : '#1B4F8A'}
          strokeWidth={isActive('suspension') ? 1.5 : 0.75}
          strokeDasharray={isActive('suspension') ? '0' : '3 2'}
        />
        <text x="190" y="248" textAnchor="middle" fill={fillColor('suspension')}
          fontSize="7" letterSpacing="1" opacity="0.9">SUSP</text>
        <text x="685" y="248" textAnchor="middle" fill={fillColor('suspension')}
          fontSize="7" letterSpacing="1" opacity="0.9">SUSP</text>
      </g>

      {/* TRANSMISSION — between engine and cabin */}
      <g
        id="region-transmission"
        style={regionStyle('transmission')}
        onClick={() => onSystemClick('transmission')}
      >
        <rect x="600" y="215" width="85" height="45"
          fill={fillColor('transmission')} fillOpacity={fillOpacity('transmission')}
          stroke={isActive('transmission') ? systemColors.transmission : '#1B4F8A'}
          strokeWidth={isActive('transmission') ? 1.5 : 0.75}
          strokeDasharray={isActive('transmission') ? '0' : '3 2'}
        />
        <text x="642" y="232" textAnchor="middle" fill={fillColor('transmission')}
          fontSize="7" letterSpacing="1" opacity="0.9">TRANS</text>
        <text x="642" y="242" textAnchor="middle" fill={fillColor('transmission')}
          fontSize="7" opacity="0.6">G96 6-spd</text>
      </g>

      {/* ELECTRICAL — cabin/fuse area */}
      <g
        id="region-electrical"
        style={regionStyle('electrical')}
        onClick={() => onSystemClick('electrical')}
      >
        <rect x="340" y="210" width="180" height="55"
          fill={fillColor('electrical')} fillOpacity={fillOpacity('electrical')}
          stroke={isActive('electrical') ? systemColors.electrical : '#1B4F8A'}
          strokeWidth={isActive('electrical') ? 1.5 : 0.75}
          strokeDasharray={isActive('electrical') ? '0' : '3 2'}
        />
        <text x="430" y="232" textAnchor="middle" fill={fillColor('electrical')}
          fontSize="7" letterSpacing="1.2" opacity="0.9">ELECTRICAL</text>
        <text x="430" y="243" textAnchor="middle" fill={fillColor('electrical')}
          fontSize="7" opacity="0.6">PSM · OBD · ABS</text>
      </g>

      {/* BODY & SEALS — outer shell highlight */}
      <g
        id="region-body"
        style={regionStyle('body')}
        onClick={() => onSystemClick('body')}
      >
        <rect x="88" y="178" width="200" height="35"
          fill={fillColor('body')} fillOpacity={fillOpacity('body')}
          stroke={isActive('body') ? systemColors.body : '#1B4F8A'}
          strokeWidth={isActive('body') ? 1.5 : 0.75}
          strokeDasharray={isActive('body') ? '0' : '3 2'}
        />
        <text x="188" y="198" textAnchor="middle" fill={fillColor('body')}
          fontSize="7" letterSpacing="1" opacity="0.9">BODY / SEALS</text>
      </g>

      {/* ══════════════════════════════════════════
          CALLOUT LINES — blueprint annotation style
      ══════════════════════════════════════════ */}

      {/* Engine callout */}
      <line x1="750" y1="185" x2="750" y2="175" stroke="#1B4F8A" strokeWidth="0.5" opacity="0.5" />
      <line x1="750" y1="175" x2="820" y2="175" stroke="#1B4F8A" strokeWidth="0.5" opacity="0.5" />
      <text x="823" y="178" fill="#3D5A6E" fontSize="7" letterSpacing="1">M96/01</text>

      {/* Wheelbase dimension */}
      <line x1="200" y1="318" x2="700" y2="318" stroke="#1B4F8A" strokeWidth="0.5" opacity="0.4" />
      <line x1="200" y1="313" x2="200" y2="323" stroke="#1B4F8A" strokeWidth="0.5" opacity="0.4" />
      <line x1="700" y1="313" x2="700" y2="323" stroke="#1B4F8A" strokeWidth="0.5" opacity="0.4" />
      <text x="450" y="328" textAnchor="middle" fill="#3D5A6E" fontSize="7" letterSpacing="1">WHEELBASE 2350mm</text>

      {/* Overall length */}
      <line x1="88" y1="333" x2="830" y2="333" stroke="#1B4F8A" strokeWidth="0.4" opacity="0.3" />
      <text x="450" y="340" textAnchor="middle" fill="#3D5A6E" fontSize="6.5" letterSpacing="0.8" opacity="0.6">4430mm</text>

      {/* ══════════════════════════════════════════
          TITLE BLOCK
      ══════════════════════════════════════════ */}
      <rect x="2" y="2" width="180" height="42" stroke="#1B4F8A" strokeWidth="0.5" fill="rgba(7,13,26,0.7)" />
      <line x1="2" y1="16" x2="182" y2="16" stroke="#1B4F8A" strokeWidth="0.3" />
      <text x="8" y="12" fill="#6B9EBF" fontSize="7" letterSpacing="2">PORSCHE 996 · C4S</text>
      <text x="8" y="26" fill="#3D5A6E" fontSize="6.5" letterSpacing="1">SIDE ELEVATION — SCHEMATIC</text>
      <text x="8" y="36" fill="#3D5A6E" fontSize="6" letterSpacing="0.8">996 TRAINER · DWG-001 · NOT TO SCALE</text>
    </svg>
  )
}
