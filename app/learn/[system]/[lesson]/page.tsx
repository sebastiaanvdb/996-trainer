import { ENGINE_MODULES } from '@/content/modules/engine'
import { SYSTEMS } from '@/content/systems'
import { ModuleViewer } from './_client'
import { Module } from '@/lib/types'

const ALL_MODULES: Module[] = [...ENGINE_MODULES]

export function generateStaticParams() {
  return ALL_MODULES.map(mod => ({
    system: mod.systemId,
    lesson: mod.id,
  }))
}

type Params = Promise<{ system: string; lesson: string }>

export default async function LessonPage({ params }: { params: Params }) {
  const { system: systemId, lesson: moduleId } = await params
  const mod = ALL_MODULES.find(m => m.id === moduleId)
  const sys = SYSTEMS.find(s => s.id === systemId)

  if (!mod || !sys) {
    return (
      <div className="px-6 pt-10">
        <p className="label-mono mb-2">404</p>
        <p style={{ color: '#3D5A6E' }}>Module not found.</p>
      </div>
    )
  }

  return <ModuleViewer mod={mod} sysColor={sys.color} sysLabel={sys.shortLabel} />
}
