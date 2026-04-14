'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/',         label: 'Dashboard', mono: 'DASH' },
  { href: '/explore',  label: 'Explore',   mono: 'XPLR' },
  { href: '/learn',    label: 'Learn',     mono: 'LRNN' },
  { href: '/specs',    label: 'Specs',     mono: 'SPEC' },
  { href: '/diagnose', label: 'Diagnose',  mono: 'DIAG' },
  { href: '/jobs',     label: 'Jobs',      mono: 'JOBS' },
]

export default function Nav() {
  const pathname = usePathname()

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 h-14 flex items-center px-6 gap-8"
      style={{
        backgroundColor: 'rgba(7,13,26,0.92)',
        borderBottom: '1px solid #1B4F8A',
        backdropFilter: 'blur(12px)',
      }}
    >
      {/* Wordmark */}
      <Link href="/" className="flex items-center gap-3 mr-4 shrink-0">
        <PorscheShieldIcon />
        <div className="flex flex-col leading-none">
          <span
            className="text-xs font-bold tracking-[0.2em] uppercase"
            style={{ fontFamily: 'Space Mono, monospace', color: '#E2EAF0' }}
          >
            996
          </span>
          <span
            className="text-[10px] tracking-[0.15em] uppercase"
            style={{ fontFamily: 'Space Mono, monospace', color: '#6B9EBF' }}
          >
            Trainer
          </span>
        </div>
      </Link>

      {/* Divider */}
      <div className="w-px h-6 shrink-0" style={{ backgroundColor: '#1B4F8A' }} />

      {/* Links */}
      <div className="flex items-center gap-1">
        {links.map(({ href, label, mono }) => {
          const active = pathname === href || (href !== '/' && pathname.startsWith(href))
          return (
            <Link
              key={href}
              href={href}
              className="relative px-3 py-1.5 flex flex-col items-center gap-0.5 rounded-sm transition-all duration-150"
              style={{
                backgroundColor: active ? 'rgba(27,79,138,0.25)' : 'transparent',
                border: active ? '1px solid rgba(27,79,138,0.6)' : '1px solid transparent',
              }}
            >
              <span
                className="text-[9px] tracking-[0.15em]"
                style={{
                  fontFamily: 'Space Mono, monospace',
                  color: active ? '#A8CCDF' : '#3D5A6E',
                }}
              >
                {mono}
              </span>
              <span
                className="text-[11px] font-medium"
                style={{ color: active ? '#E2EAF0' : '#7A96AA' }}
              >
                {label}
              </span>
            </Link>
          )
        })}
      </div>

      {/* Right: model badge */}
      <div className="ml-auto flex items-center gap-2">
        <span
          className="text-[10px] tracking-[0.12em] uppercase px-2 py-1 rounded-sm"
          style={{
            fontFamily: 'Space Mono, monospace',
            color: '#D5001C',
            border: '1px solid rgba(213,0,28,0.3)',
            backgroundColor: 'rgba(213,0,28,0.08)',
          }}
        >
          996 C4S
        </span>
      </div>
    </nav>
  )
}

function PorscheShieldIcon() {
  return (
    <svg width="22" height="26" viewBox="0 0 22 26" fill="none">
      <path
        d="M11 1L21 5V13C21 18.5 16.5 23.5 11 25C5.5 23.5 1 18.5 1 13V5L11 1Z"
        stroke="#1B4F8A"
        strokeWidth="1"
        fill="none"
      />
      <path
        d="M11 1L21 5V13C21 18.5 16.5 23.5 11 25C5.5 23.5 1 18.5 1 13V5L11 1Z"
        stroke="#6B9EBF"
        strokeWidth="0.5"
        fill="rgba(27,79,138,0.15)"
      />
      {/* Horizontal bar */}
      <line x1="1" y1="13" x2="21" y2="13" stroke="#1B4F8A" strokeWidth="0.75" />
      {/* Vertical bar */}
      <line x1="11" y1="1" x2="11" y2="25" stroke="#1B4F8A" strokeWidth="0.75" />
      {/* Top-left horse silhouette suggestion */}
      <rect x="3" y="3" width="7" height="9" fill="rgba(213,0,28,0.5)" />
      <rect x="12" y="15" width="7" height="9" fill="rgba(213,0,28,0.5)" />
    </svg>
  )
}
