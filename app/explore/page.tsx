'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { SYSTEMS } from '@/content/systems'
import { SystemId, CarSystem } from '@/lib/types'

// Pin positions on the 3/4-view factory illustration (% of image dimensions)
// Image: front-left 3/4 view, front of car at bottom-left, rear at top-right
const SYSTEM_PINS: Record<SystemId, { x: number; y: number; label: string }> = {
  engine:       { x: 72, y: 26, label: 'ENGINE' },
  cooling:      { x:  8, y: 50, label: 'COOL' },
  lubrication:  { x: 67, y: 43, label: 'OIL' },
  brakes:       { x: 14, y: 57, label: 'BRK-F' },
  suspension:   { x: 56, y: 54, label: 'SUSP' },
  transmission: { x: 53, y: 38, label: 'TRANS' },
  electrical:   { x: 35, y: 26, label: 'ELEC' },
  body:         { x: 29, y: 41, label: 'BODY' },
}

function ExploreContent() {
  const searchParams = useSearchParams()
  const [activeSystem, setActiveSystem] = useState<SystemId | null>(null)

  useEffect(() => {
    const param = searchParams.get('system') as SystemId | null
    if (param && SYSTEMS.find(s => s.id === param)) setActiveSystem(param)
  }, [searchParams])

  const selectedSystem = SYSTEMS.find(s => s.id === activeSystem) ?? null

  const handlePin = (id: SystemId) =>
    setActiveSystem(prev => (prev === id ? null : id))

  return (
    // h-[calc(100vh-3.5rem)] = full viewport minus the 56px fixed nav
    <div className="flex flex-col" style={{ height: 'calc(100vh - 3.5rem)' }}>
      {/* Header */}
      <div className="px-6 pt-6 pb-3 max-w-7xl mx-auto w-full shrink-0">
        <p className="label-mono mb-1">996 Anatomy Explorer · DWG-001</p>
        <h1 className="text-2xl font-light" style={{ color: '#E2EAF0' }}>
          Vehicle <span style={{ color: '#6B9EBF' }}>Systems</span>
        </h1>
        <p className="text-xs mt-0.5" style={{ color: '#3D5A6E' }}>
          Click a pin on the diagram — or select a system from the list
        </p>
      </div>

      {/* Main layout — flex-1 fills exactly the remaining height */}
      <div className="flex-1 flex gap-4 w-full px-6 pb-5 min-h-0">

        {/* Diagram */}
        <div
          className="flex-1 blueprint-panel corner-brackets relative overflow-hidden flex items-center justify-center min-h-0"
        >
          {/* Blueprint grid overlay */}
          <div className="absolute inset-0 pointer-events-none" style={{
            backgroundImage: 'linear-gradient(rgba(27,79,138,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(27,79,138,0.08) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }} />

          {/* Factory illustration — fills the panel, no wrapper rectangle */}
          <Image
            src="/manual/996-intro-crop.png"
            alt="Porsche 996 — factory illustration"
            width={2221}
            height={1390}
            className="absolute inset-0 w-full h-full"
            style={{
              objectFit: 'contain',
              objectPosition: 'center',
              filter: 'invert(1) brightness(0.88) contrast(1.1) sepia(0.3) hue-rotate(185deg)',
              opacity: 0.9,
              maskImage: 'linear-gradient(to bottom, black 96%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 96%, transparent 100%)',
            }}
            priority
          />

          {/* SVG pin overlay — same coordinate space as the image */}
          <svg
            viewBox="0 0 100 62.6"
            className="absolute inset-0 w-full h-full"
            preserveAspectRatio="xMidYMid meet"
          >
            {SYSTEMS.map((sys) => {
              const pin = SYSTEM_PINS[sys.id]
              const isActive = activeSystem === sys.id
              const isDimmed = activeSystem !== null && !isActive

              return (
                <g
                  key={sys.id}
                  onClick={() => handlePin(sys.id)}
                  style={{
                    cursor: 'pointer',
                    opacity: isDimmed ? 0.3 : 1,
                    transition: 'opacity 0.2s',
                  }}
                >
                  <circle cx={pin.x} cy={pin.y} r="5" fill="transparent" />
                  {isActive && (
                    <circle cx={pin.x} cy={pin.y} r="4" fill="none"
                      stroke={sys.color} strokeWidth="0.4" opacity="0.4" />
                  )}
                  <circle
                    cx={pin.x} cy={pin.y}
                    r={isActive ? 2.2 : 1.6}
                    fill={isActive ? sys.color : '#6B9EBF'}
                    style={{ transition: 'r 0.15s, fill 0.15s' }}
                  />
                  <line
                    x1={pin.x + 1.6} y1={pin.y}
                    x2={pin.x + 2.8} y2={pin.y}
                    stroke={isActive ? sys.color : '#3D6F9A'} strokeWidth="0.3"
                  />
                  {/* Label chip — dark bg for contrast against illustration */}
                  <rect
                    x={pin.x + 2.8}
                    y={pin.y - 1.6}
                    width={pin.label.length * 1.22 + 1.4}
                    height={2.9}
                    rx="0.35"
                    fill="#070D1A"
                    fillOpacity="0.88"
                    stroke={isActive ? sys.color : '#2A5A7A'}
                    strokeWidth="0.22"
                  />
                  <text
                    x={pin.x + 3.5} y={pin.y + 0.75}
                    fontSize="2.1"
                    fill={isActive ? sys.color : '#A8CCDF'}
                    style={{ fontFamily: 'Space Mono, monospace', letterSpacing: '0.07em', userSelect: 'none', transition: 'fill 0.15s' }}
                  >
                    {pin.label}
                  </text>
                </g>
              )
            })}
          </svg>

          {/* Title block — bottom left */}
          <div
            className="absolute bottom-3 left-3 px-2 py-1.5"
            style={{ border: '1px solid #1B4F8A', backgroundColor: 'rgba(7,13,26,0.85)' }}
          >
            <p className="label-mono text-[9px]">PORSCHE 911 CARRERA (996)</p>
            <p className="label-mono text-[9px]" style={{ color: '#3D5A6E' }}>
              3/4 ELEVATION · SOURCE: WSM WKD 483 721
            </p>
          </div>

          {/* Dismiss hint */}
          {activeSystem && (
            <button
              onClick={() => setActiveSystem(null)}
              className="absolute top-3 right-3 label-mono text-[9px] px-2 py-1"
              style={{ border: '1px solid #1B4F8A', backgroundColor: 'rgba(7,13,26,0.85)', color: '#3D5A6E' }}
            >
              [clear]
            </button>
          )}
        </div>

        {/* Side panel */}
        <div className="w-72 shrink-0 min-h-0 overflow-y-auto">
          <AnimatePresence mode="wait">
            {selectedSystem ? (
              <SystemPanel
                key={selectedSystem.id}
                system={selectedSystem}
                onClose={() => setActiveSystem(null)}
              />
            ) : (
              <SystemListPanel
                key="list"
                systems={SYSTEMS}
                activeSystem={activeSystem}
                onSelect={handlePin}
              />
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

export default function ExplorePage() {
  return (
    <Suspense>
      <ExploreContent />
    </Suspense>
  )
}

/* ─── System list panel ─── */
function SystemListPanel({
  systems,
  activeSystem,
  onSelect,
}: {
  systems: CarSystem[]
  activeSystem: SystemId | null
  onSelect: (id: SystemId) => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.18 }}
      className="flex flex-col gap-1.5"
    >
      <p className="label-mono mb-2">Systems · 996 / M96</p>
      {systems.map((sys) => {
        const isActive = activeSystem === sys.id
        return (
          <button
            key={sys.id}
            onClick={() => onSelect(sys.id)}
            className="blueprint-panel p-3 text-left flex items-center gap-3 w-full transition-all duration-150"
            style={isActive ? { borderColor: sys.color, backgroundColor: sys.color + '12' } : {}}
          >
            <svg width="10" height="10" viewBox="0 0 10 10" className="shrink-0">
              <circle cx="5" cy="5" r="4" fill="none" stroke={sys.color} strokeWidth="1" />
              <circle cx="5" cy="5" r={isActive ? 3 : 1.8} fill={sys.color} opacity={isActive ? 0.9 : 0.6}
                style={{ transition: 'r 0.15s' }} />
            </svg>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span
                  className="text-[10px] font-bold tracking-widest shrink-0"
                  style={{ fontFamily: 'Space Mono, monospace', color: sys.color }}
                >
                  {sys.shortLabel}
                </span>
                <span className="text-xs font-medium truncate" style={{ color: '#E2EAF0' }}>
                  {sys.label}
                </span>
              </div>
              <p className="text-[10px] truncate mt-0.5" style={{ color: '#3D5A6E' }}>
                {sys.criticalTopics[0]} · {sys.criticalTopics[1]}
              </p>
            </div>
            <span className="ml-auto text-[10px] shrink-0" style={{ color: isActive ? sys.color : '#1B4F8A' }}>
              {isActive ? '●' : '→'}
            </span>
          </button>
        )
      })}
    </motion.div>
  )
}

/* ─── System detail panel ─── */
function SystemPanel({ system, onClose }: { system: CarSystem; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 30 }}
      transition={{ duration: 0.18 }}
      className="blueprint-panel-elevated flex flex-col overflow-hidden"
      style={{ borderColor: system.color, minHeight: 420 }}
    >
      {/* Header */}
      <div className="px-4 py-3 flex items-center gap-3"
        style={{ borderBottom: `1px solid ${system.color}30` }}>
        <svg width="12" height="12" viewBox="0 0 12 12">
          <circle cx="6" cy="6" r="5" fill="none" stroke={system.color} strokeWidth="1.5" />
          <circle cx="6" cy="6" r="2.5" fill={system.color} />
        </svg>
        <div className="flex-1 min-w-0">
          <span className="text-[10px] tracking-[0.18em] block"
            style={{ fontFamily: 'Space Mono, monospace', color: system.color }}>
            {system.shortLabel} / SYSTEM
          </span>
          <span className="text-sm font-medium" style={{ color: '#E2EAF0' }}>{system.label}</span>
        </div>
        <button onClick={onClose}
          className="text-xs hover:text-white transition-colors shrink-0"
          style={{ color: '#3D5A6E', fontFamily: 'Space Mono, monospace' }}>
          [×]
        </button>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-5">
        <p className="text-xs leading-relaxed" style={{ color: '#7A96AA' }}>
          {system.description}
        </p>

        <div>
          <p className="label-mono mb-2.5">Critical Topics</p>
          <div className="flex flex-col gap-1.5">
            {system.criticalTopics.map((topic, i) => (
              <div key={i} className="flex items-start gap-2">
                <span style={{ color: system.color, fontSize: '10px', marginTop: 1 }}>▸</span>
                <span className="text-xs" style={{ color: '#A8CCDF' }}>{topic}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 rounded-sm"
          style={{ backgroundColor: 'rgba(27,79,138,0.1)', border: '1px solid #0F2A4D' }}>
          <div>
            <div className="text-xl font-light"
              style={{ fontFamily: 'Space Mono, monospace', color: system.color }}>
              {system.moduleCount}
            </div>
            <div className="label-mono">Modules</div>
          </div>
          <div style={{ width: '1px', height: 36, backgroundColor: '#0F2A4D' }} />
          <p className="text-xs" style={{ color: '#3D5A6E' }}>
            Theory, procedures and diagnostics
          </p>
        </div>

        <a href={`/learn/${system.id}`}
          className="block text-center py-2.5 px-4 text-xs font-medium tracking-widest uppercase transition-all duration-150 hover:opacity-90"
          style={{
            fontFamily: 'Space Mono, monospace',
            backgroundColor: system.color + '18',
            border: `1px solid ${system.color}60`,
            color: system.color,
          }}>
          Start Learning →
        </a>

        {/* Blueprint footer */}
        <div className="mt-auto pt-4" style={{ borderTop: '1px solid #0F2A4D' }}>
          <svg width="100%" height="24" viewBox="0 0 260 24" fill="none">
            <line x1="0" y1="12" x2="240" y2="12" stroke="#1B4F8A" strokeWidth="0.4" strokeDasharray="4 3" />
            <circle cx="244" cy="12" r="3" stroke="#1B4F8A" strokeWidth="0.5" fill="none" />
            <circle cx="244" cy="12" r="1" fill="#1B4F8A" />
          </svg>
          <p className="text-[9px] tracking-[0.12em] uppercase mt-1"
            style={{ fontFamily: 'Space Mono, monospace', color: '#1B4F8A' }}>
            REF: 996-{system.shortLabel}-SYS
          </p>
        </div>
      </div>
    </motion.div>
  )
}
