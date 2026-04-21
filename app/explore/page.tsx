'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { SYSTEMS } from '@/content/systems'
import { ENGINE_MODULES } from '@/content/modules/engine'
import { SystemId, CarSystem, Module } from '@/lib/types'

// ─── Module map: systemId → first available module ───────────────────────────
const ALL_MODULES: Module[] = [...ENGINE_MODULES]
const MODULE_MAP: Record<string, Module> = {}
for (const mod of ALL_MODULES) {
  if (!MODULE_MAP[mod.systemId]) MODULE_MAP[mod.systemId] = mod
}

// ─── Pin positions on 2221×1390 illustration (% of image dimensions) ─────────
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
    /*
      Mobile:  flex-col, natural scroll
      Desktop: fixed full-viewport height (minus nav), no page scroll
    */
    <div className="flex flex-col md:h-[calc(100vh-3.5rem)]">

      {/* ── Header ─────────────────────────────────────────────────────── */}
      <div className="px-4 pt-4 pb-2 md:px-6 md:pt-6 md:pb-3 w-full shrink-0">
        <p className="label-mono mb-0.5 md:mb-1">996 Anatomy Explorer · DWG-001</p>
        <h1 className="text-xl md:text-2xl font-light" style={{ color: '#E2EAF0' }}>
          Vehicle <span style={{ color: '#6B9EBF' }}>Systems</span>
        </h1>
        <p className="text-xs mt-0.5 hidden md:block" style={{ color: '#3D5A6E' }}>
          Tap a pin on the diagram — or select a system from the list
        </p>
      </div>

      {/* ── Main area ───────────────────────────────────────────────────── */}
      <div className="flex flex-col md:flex-row md:flex-1 gap-3 md:gap-4 px-4 md:px-6 pb-4 md:pb-5 md:min-h-0">

        {/* ── Diagram ─────────────────────────────────────────────────── */}
        {/*
          Mobile:  full-width, aspect-ratio-driven height (car fills the box)
          Desktop: flex-1, height-constrained (fills remaining viewport)
        */}
        <div
          className="
            w-full relative overflow-hidden flex items-center justify-center
            aspect-[2221/1390]
            md:aspect-auto md:flex-1 md:min-h-0
            blueprint-panel corner-brackets
          "
        >
          {/* Blueprint grid overlay */}
          <div className="absolute inset-0 pointer-events-none" style={{
            backgroundImage: 'linear-gradient(rgba(27,79,138,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(27,79,138,0.08) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }} />

          {/* Factory illustration */}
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

          {/* SVG pin overlay */}
          <svg
            viewBox="0 0 100 62.6"
            className="absolute inset-0 w-full h-full"
            preserveAspectRatio="xMidYMid meet"
          >
            {SYSTEMS.map((sys) => {
              const pin = SYSTEM_PINS[sys.id]
              const isActive = activeSystem === sys.id
              const isDimmed = activeSystem !== null && !isActive
              const hasModules = !!MODULE_MAP[sys.id]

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
                  {/* Hit area */}
                  <circle cx={pin.x} cy={pin.y} r="6" fill="transparent" />

                  {/* Active ring */}
                  {isActive && (
                    <circle cx={pin.x} cy={pin.y} r="4" fill="none"
                      stroke={sys.color} strokeWidth="0.4" opacity="0.4" />
                  )}

                  {/* Core dot */}
                  <circle
                    cx={pin.x} cy={pin.y}
                    r={isActive ? 2.2 : 1.6}
                    fill={isActive ? sys.color : (hasModules ? '#6B9EBF' : '#2A5A7A')}
                    style={{ transition: 'r 0.15s, fill 0.15s' }}
                  />

                  {/* Module-available ring (subtle) */}
                  {hasModules && !isActive && (
                    <circle cx={pin.x} cy={pin.y} r="2.6" fill="none"
                      stroke={sys.color} strokeWidth="0.25" opacity="0.5" />
                  )}

                  {/* Stem */}
                  <line
                    x1={pin.x + 1.6} y1={pin.y}
                    x2={pin.x + 2.8} y2={pin.y}
                    stroke={isActive ? sys.color : '#3D6F9A'} strokeWidth="0.3"
                  />

                  {/* Label chip */}
                  <rect
                    x={pin.x + 2.8}
                    y={pin.y - 1.6}
                    width={pin.label.length * 1.22 + 1.4}
                    height={2.9}
                    rx="0.35"
                    fill="#070D1A"
                    fillOpacity="0.88"
                    stroke={isActive ? sys.color : (hasModules ? '#2A5A7A' : '#152A3E')}
                    strokeWidth="0.22"
                  />
                  <text
                    x={pin.x + 3.5} y={pin.y + 0.75}
                    fontSize="2.1"
                    fill={isActive ? sys.color : (hasModules ? '#A8CCDF' : '#4A6A80')}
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
            className="absolute bottom-2 left-2 md:bottom-3 md:left-3 px-2 py-1.5"
            style={{ border: '1px solid #1B4F8A', backgroundColor: 'rgba(7,13,26,0.85)' }}
          >
            <p className="label-mono text-[9px]">PORSCHE 911 CARRERA (996)</p>
            <p className="label-mono text-[9px] hidden md:block" style={{ color: '#3D5A6E' }}>
              3/4 ELEVATION · SOURCE: WSM WKD 483 721
            </p>
          </div>

          {/* Clear button */}
          {activeSystem && (
            <button
              onClick={() => setActiveSystem(null)}
              className="absolute top-2 right-2 md:top-3 md:right-3 label-mono text-[9px] px-2 py-1"
              style={{ border: '1px solid #1B4F8A', backgroundColor: 'rgba(7,13,26,0.85)', color: '#3D5A6E' }}
            >
              [clear]
            </button>
          )}
        </div>

        {/* ── Side / bottom panel ─────────────────────────────────────── */}
        {/*
          Mobile:  full-width below diagram, natural height
          Desktop: fixed-width sidebar, scrollable
        */}
        <div className="w-full md:w-72 md:shrink-0 md:min-h-0 md:overflow-y-auto">
          <AnimatePresence mode="wait">
            {selectedSystem ? (
              <SystemPanel
                key={selectedSystem.id}
                system={selectedSystem}
                firstModule={MODULE_MAP[selectedSystem.id] ?? null}
                onClose={() => setActiveSystem(null)}
              />
            ) : (
              <SystemListPanel
                key="list"
                systems={SYSTEMS}
                activeSystem={activeSystem}
                moduleMap={MODULE_MAP}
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

/* ─── System list panel ───────────────────────────────────────────────────── */
function SystemListPanel({
  systems,
  activeSystem,
  moduleMap,
  onSelect,
}: {
  systems: CarSystem[]
  activeSystem: SystemId | null
  moduleMap: Record<string, Module>
  onSelect: (id: SystemId) => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.18 }}
      className="grid grid-cols-2 md:grid-cols-1 gap-1.5"
    >
      <p className="label-mono mb-1 col-span-2 md:col-span-1">Systems · 996 / M96</p>
      {systems.map((sys) => {
        const isActive = activeSystem === sys.id
        const hasModule = !!moduleMap[sys.id]
        return (
          <button
            key={sys.id}
            onClick={() => onSelect(sys.id)}
            className="blueprint-panel p-2.5 md:p-3 text-left flex items-center gap-2.5 md:gap-3 w-full transition-all duration-150"
            style={isActive ? { borderColor: sys.color, backgroundColor: sys.color + '12' } : {}}
          >
            <svg width="10" height="10" viewBox="0 0 10 10" className="shrink-0">
              <circle cx="5" cy="5" r="4" fill="none" stroke={sys.color} strokeWidth="1" />
              <circle cx="5" cy="5" r={isActive ? 3 : 1.8} fill={sys.color} opacity={isActive ? 0.9 : 0.6}
                style={{ transition: 'r 0.15s' }} />
            </svg>
            <div className="min-w-0 flex-1">
              {/* Mobile: just the label */}
              <span className="block md:hidden text-xs font-medium truncate" style={{ color: '#E2EAF0' }}>
                {sys.label}
              </span>
              {/* Desktop: mono badge + label */}
              <div className="hidden md:flex items-center gap-2">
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
              <p className="text-[10px] truncate mt-0.5 hidden md:block" style={{ color: '#3D5A6E' }}>
                {sys.criticalTopics[0]} · {sys.criticalTopics[1]}
              </p>
            </div>
            {/* Module indicator */}
            <span
              className="ml-auto shrink-0 text-xs"
              style={{ color: hasModule ? sys.color : '#1B4F8A' }}
            >
              {hasModule ? '→' : '—'}
            </span>
          </button>
        )
      })}
    </motion.div>
  )
}

/* ─── System detail panel ─────────────────────────────────────────────────── */
function SystemPanel({
  system,
  firstModule,
  onClose,
}: {
  system: CarSystem
  firstModule: Module | null
  onClose: () => void
}) {
  const learnHref = firstModule
    ? `/learn/${system.id}/${firstModule.id}`
    : `/learn`

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.18 }}
      className="blueprint-panel-elevated flex flex-col overflow-hidden"
      style={{ borderColor: system.color }}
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
      <div className="flex-1 px-4 py-4 flex flex-col gap-4 md:gap-5">
        <p className="text-xs leading-relaxed" style={{ color: '#7A96AA' }}>
          {system.description}
        </p>

        {/* Critical topics */}
        <div>
          <p className="label-mono mb-2">Critical Topics</p>
          <div className="grid grid-cols-2 md:grid-cols-1 gap-1.5">
            {system.criticalTopics.map((topic, i) => (
              <div key={i} className="flex items-start gap-2">
                <span style={{ color: system.color, fontSize: '10px', marginTop: 1 }}>▸</span>
                <span className="text-xs" style={{ color: '#A8CCDF' }}>{topic}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Module count */}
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
            {firstModule ? firstModule.title : 'Theory, procedures and diagnostics'}
          </p>
        </div>

        {/* CTA — links to first module if available */}
        <Link
          href={learnHref}
          className="block text-center py-2.5 px-4 text-xs font-medium tracking-widest uppercase transition-all duration-150 hover:opacity-90"
          style={{
            fontFamily: 'Space Mono, monospace',
            backgroundColor: system.color + '18',
            border: `1px solid ${system.color}60`,
            color: system.color,
          }}
        >
          {firstModule ? 'Start Module →' : 'View Curriculum →'}
        </Link>

        {/* Blueprint footer — desktop only */}
        <div className="hidden md:block mt-auto pt-4" style={{ borderTop: '1px solid #0F2A4D' }}>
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
