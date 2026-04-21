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
      className="fixed top-0 left-0 right-0 z-50 h-14 flex items-center px-3 md:px-6 gap-2 md:gap-8"
      style={{
        backgroundColor: 'rgba(7,13,26,0.96)',
        borderBottom: '1px solid #1B4F8A',
        backdropFilter: 'blur(12px)',
      }}
    >
      {/* Wordmark */}
      <Link href="/" className="flex items-center gap-2 md:gap-3 md:mr-4 shrink-0">
        <PorscheShieldIcon />
        <div className="hidden md:flex flex-col leading-none">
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
        {/* Mobile wordmark — inline, no line break */}
        <span
          className="md:hidden text-xs font-bold tracking-[0.18em] uppercase"
          style={{ fontFamily: 'Space Mono, monospace', color: '#E2EAF0' }}
        >
          996
        </span>
      </Link>

      {/* Divider */}
      <div className="w-px h-6 shrink-0 hidden md:block" style={{ backgroundColor: '#1B4F8A' }} />

      {/* Links — scrollable on mobile */}
      <div className="flex items-center gap-0.5 md:gap-1 overflow-x-auto no-scrollbar flex-1 md:flex-none">
        {links.map(({ href, label, mono }) => {
          const active = pathname === href || (href !== '/' && pathname.startsWith(href))
          return (
            <Link
              key={href}
              href={href}
              className="relative px-2 md:px-3 py-1.5 flex flex-col items-center gap-0.5 rounded-sm transition-all duration-150 shrink-0"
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
              {/* Full label only on md+ */}
              <span
                className="hidden md:block text-[11px] font-medium"
                style={{ color: active ? '#E2EAF0' : '#7A96AA' }}
              >
                {label}
              </span>
            </Link>
          )
        })}
      </div>

      {/* Right: model badge — hidden on small mobile */}
      <div className="ml-auto items-center gap-2 hidden sm:flex shrink-0">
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
      <line x1="1" y1="13" x2="21" y2="13" stroke="#1B4F8A" strokeWidth="0.75" />
      <line x1="11" y1="1" x2="11" y2="25" stroke="#1B4F8A" strokeWidth="0.75" />
      <rect x="3" y="3" width="7" height="9" fill="rgba(213,0,28,0.5)" />
      <rect x="12" y="15" width="7" height="9" fill="rgba(213,0,28,0.5)" />
    </svg>
  )
}
