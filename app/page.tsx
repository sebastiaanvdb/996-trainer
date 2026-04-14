'use client'

import Link from 'next/link'
import { SYSTEMS } from '@/content/systems'

const quickLinks = [
  { href: '/explore',  label: 'Anatomy Explorer', sub: 'Interactive 996 diagram',    mono: '01' },
  { href: '/learn',    label: 'Curriculum',        sub: 'Structured lessons',         mono: '02' },
  { href: '/specs',    label: 'Spec Reference',    sub: 'Torque · fluid · clearance', mono: '03' },
  { href: '/diagnose', label: 'Diagnose',          sub: 'Symptom → fault tree',       mono: '04' },
]

export default function DashboardPage() {
  return (
    <div className="min-h-screen px-6 py-10 max-w-6xl mx-auto">

      {/* Header */}
      <div className="mb-12">
        <p className="label-mono mb-3">System ready — model 996 / C4S</p>
        <h1
          className="text-4xl font-light tracking-tight mb-3"
          style={{ color: '#E2EAF0', fontFamily: 'Inter, sans-serif' }}
        >
          Workshop <span style={{ color: '#D5001C' }}>Dashboard</span>
        </h1>
        <p style={{ color: '#7A96AA', maxWidth: '480px', lineHeight: 1.7, fontSize: '0.9rem' }}>
          Your training platform for the Porsche 996. Learn the systems, master the procedures,
          understand the failure modes — before they find you.
        </p>
      </div>

      {/* Quick Nav */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-12">
        {quickLinks.map(({ href, label, sub, mono }) => (
          <Link
            key={href}
            href={href}
            className="blueprint-panel corner-brackets p-5 flex flex-col gap-3 group transition-all duration-200 hover:border-[#6B9EBF]"
          >
            <span className="label-mono">{mono} / {label.toUpperCase().slice(0,4)}</span>
            <div>
              <div
                className="text-sm font-medium mb-1 group-hover:text-white transition-colors"
                style={{ color: '#E2EAF0' }}
              >
                {label}
              </div>
              <div className="text-xs" style={{ color: '#3D5A6E' }}>{sub}</div>
            </div>
          </Link>
        ))}
      </div>

      {/* Systems grid */}
      <div className="mb-6">
        <p className="label-mono mb-5">Vehicle systems — 996 / M96</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {SYSTEMS.map((sys) => (
            <Link
              key={sys.id}
              href={`/explore?system=${sys.id}`}
              className="blueprint-panel p-4 flex flex-col gap-3 group transition-all duration-200 hover:border-[#6B9EBF]"
            >
              {/* Top row */}
              <div className="flex items-center justify-between">
                <span
                  className="text-[10px] tracking-[0.15em] font-bold"
                  style={{ fontFamily: 'Space Mono, monospace', color: sys.color }}
                >
                  {sys.shortLabel}
                </span>
                <SystemDot color={sys.color} />
              </div>

              {/* Label */}
              <div>
                <div className="text-sm font-medium mb-1" style={{ color: '#E2EAF0' }}>
                  {sys.label}
                </div>
                <div className="text-[11px] leading-relaxed" style={{ color: '#3D5A6E' }}>
                  {sys.description.slice(0, 72)}…
                </div>
              </div>

              {/* Footer */}
              <div
                className="flex items-center gap-2 mt-auto pt-2"
                style={{ borderTop: '1px solid #0F2A4D' }}
              >
                <span className="label-mono">{sys.moduleCount} modules</span>
                <span style={{ color: '#1B4F8A', fontSize: '10px', marginLeft: 'auto' }}>→ Explore</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <BlueprintAnnotation />
    </div>
  )
}

function SystemDot({ color }: { color: string }) {
  return (
    <svg width="8" height="8" viewBox="0 0 8 8">
      <circle cx="4" cy="4" r="3" fill="none" stroke={color} strokeWidth="1" />
      <circle cx="4" cy="4" r="1.5" fill={color} opacity="0.6" />
    </svg>
  )
}

function BlueprintAnnotation() {
  return (
    <div className="mt-16 flex items-start gap-4 select-none" style={{ opacity: 0.3 }}>
      <svg width="120" height="40" viewBox="0 0 120 40" fill="none">
        <line x1="0" y1="20" x2="110" y2="20" stroke="#1B4F8A" strokeWidth="0.5" strokeDasharray="4 3" />
        <circle cx="114" cy="20" r="3" stroke="#1B4F8A" strokeWidth="0.5" fill="none" />
        <line x1="0" y1="15" x2="0" y2="25" stroke="#1B4F8A" strokeWidth="0.5" />
      </svg>
      <div>
        <p className="label-mono text-[10px]">Porsche 996 · 3.6L M96/01 · Flat-Six</p>
        <p className="label-mono text-[10px]" style={{ color: '#3D5A6E' }}>996 Trainer v0.1.0 · Solo Build</p>
      </div>
    </div>
  )
}
