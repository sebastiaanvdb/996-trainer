import Link from 'next/link'
import { SYSTEMS } from '@/content/systems'
import { ENGINE_MODULES } from '@/content/modules/engine'
import { Module } from '@/lib/types'

const ALL_MODULES: Module[] = [...ENGINE_MODULES]

const MODULE_MAP: Record<string, Module[]> = {}
for (const mod of ALL_MODULES) {
  if (!MODULE_MAP[mod.systemId]) MODULE_MAP[mod.systemId] = []
  MODULE_MAP[mod.systemId].push(mod)
}

const DIFF_LABEL: Record<string, string> = {
  beginner:     'BEG',
  intermediate: 'INT',
  advanced:     'ADV',
}

export default function LearnPage() {
  return (
    <div className="min-h-screen px-6 pt-8 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <p className="label-mono mb-1">996 Curriculum · LRNN-001</p>
      <h1 className="text-2xl font-light mb-1" style={{ color: '#E2EAF0' }}>
        Training <span style={{ color: '#6B9EBF' }}>Modules</span>
      </h1>
      <p className="text-xs mb-8" style={{ color: '#3D5A6E' }}>
        Work through each system — theory, procedures, diagnostics.
      </p>

      <div className="flex flex-col gap-8">
        {SYSTEMS.map((sys) => {
          const mods = MODULE_MAP[sys.id] ?? []
          return (
            <div key={sys.id}>
              {/* System header */}
              <div className="flex items-center gap-3 mb-3">
                <svg width="10" height="10" viewBox="0 0 10 10">
                  <circle cx="5" cy="5" r="4" fill="none" stroke={sys.color} strokeWidth="1.2" />
                  <circle cx="5" cy="5" r="2" fill={sys.color} />
                </svg>
                <span className="text-[10px] font-bold tracking-widest"
                  style={{ fontFamily: 'Space Mono, monospace', color: sys.color }}>
                  {sys.shortLabel}
                </span>
                <span className="text-sm font-medium" style={{ color: '#E2EAF0' }}>{sys.label}</span>
                <div className="flex-1" style={{ height: '1px', backgroundColor: '#0F2A4D' }} />
                <span className="label-mono">{mods.length} of {sys.moduleCount} modules</span>
              </div>

              {mods.length === 0 ? (
                <div className="blueprint-panel p-4 flex items-center gap-3"
                  style={{ opacity: 0.4 }}>
                  <span className="label-mono">COMING SOON</span>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  {mods.map((mod) => (
                    <Link
                      key={mod.id}
                      href={`/learn/${sys.id}/${mod.id}`}
                      className="blueprint-panel p-4 flex items-start gap-4 hover:border-current transition-colors duration-150 group"
                      style={{ '--hover-color': sys.color } as React.CSSProperties}
                    >
                      {/* Difficulty badge */}
                      <div className="shrink-0 mt-0.5">
                        <span
                          className="text-[9px] font-bold tracking-widest px-1.5 py-0.5"
                          style={{
                            fontFamily: 'Space Mono, monospace',
                            color: sys.color,
                            border: `1px solid ${sys.color}50`,
                            backgroundColor: `${sys.color}12`,
                          }}>
                          {DIFF_LABEL[mod.difficulty]}
                        </span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-1">
                          <span className="text-sm font-medium" style={{ color: '#E2EAF0' }}>
                            {mod.title}
                          </span>
                        </div>
                        <p className="text-xs leading-relaxed" style={{ color: '#4A6A80' }}>
                          {mod.description}
                        </p>
                        <div className="flex items-center gap-4 mt-2">
                          <span className="label-mono">{mod.lessons.length} lessons</span>
                          <span className="label-mono">{mod.estimatedMinutes} min</span>
                        </div>
                      </div>

                      <span className="shrink-0 text-sm mt-0.5 group-hover:translate-x-0.5 transition-transform"
                        style={{ color: '#1B4F8A' }}>→</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
