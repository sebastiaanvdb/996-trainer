'use client'

import { useState } from 'react'
import { Module, Lesson, ContentBlock, ChecklistItem, Question } from '@/lib/types'

export function ModuleViewer({
  mod,
  sysColor,
  sysLabel,
}: {
  mod: Module
  sysColor: string
  sysLabel: string
}) {
  const [lessonIndex, setLessonIndex] = useState(0)
  const [showQuiz, setShowQuiz] = useState(false)

  const lesson = mod.lessons[lessonIndex]
  const isLast = lessonIndex === mod.lessons.length - 1

  return (
    <div className="min-h-screen pb-16">
      {/* Top bar */}
      <div
        className="sticky top-14 z-10 border-b px-6 py-2 flex items-center gap-4"
        style={{ backgroundColor: '#070D1A', borderColor: '#0F2A4D' }}
      >
        <a href="/996-trainer/learn" className="label-mono hover:text-white transition-colors" style={{ color: '#3D5A6E' }}>
          ← Curriculum
        </a>
        <span style={{ color: '#0F2A4D' }}>|</span>
        <span
          className="text-[10px] font-bold tracking-widest"
          style={{ fontFamily: 'Space Mono, monospace', color: sysColor }}
        >
          {sysLabel}
        </span>
        <span className="text-xs truncate" style={{ color: '#4A6A80' }}>
          {mod.title}
        </span>
        <div className="ml-auto flex items-center gap-1">
          {mod.lessons.map((l, i) => (
            <button
              key={l.id}
              onClick={() => { setLessonIndex(i); setShowQuiz(false) }}
              className="w-5 h-5 flex items-center justify-center text-[9px] transition-all duration-100"
              style={{
                fontFamily: 'Space Mono, monospace',
                backgroundColor: i === lessonIndex ? sysColor + '20' : 'transparent',
                border: `1px solid ${i === lessonIndex ? sysColor : '#1B4F8A'}`,
                color: i === lessonIndex ? sysColor : '#3D5A6E',
              }}
              title={l.title}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 pt-8">
        {/* Lesson header */}
        <p className="label-mono mb-1" style={{ color: sysColor }}>
          Lesson {lessonIndex + 1} / {mod.lessons.length}
        </p>
        <h2 className="text-xl font-light mb-6" style={{ color: '#E2EAF0' }}>
          {lesson.title}
        </h2>

        {/* Content blocks */}
        <div className="flex flex-col gap-4">
          {lesson.blocks.map((block, i) => (
            <Block key={i} block={block} sysColor={sysColor} />
          ))}
        </div>

        {/* Checklist */}
        {lesson.checklist && lesson.checklist.length > 0 && (
          <ChecklistSection items={lesson.checklist} sysColor={sysColor} />
        )}

        {/* Quiz prompt */}
        {!showQuiz && lesson.quiz && lesson.quiz.length > 0 && (
          <div className="mt-10 blueprint-panel p-5 flex items-center justify-between gap-4">
            <div>
              <p className="label-mono mb-0.5" style={{ color: sysColor }}>
                Knowledge Check
              </p>
              <p className="text-xs" style={{ color: '#4A6A80' }}>
                {lesson.quiz.length} questions · test your understanding
              </p>
            </div>
            <button
              onClick={() => setShowQuiz(true)}
              className="text-xs px-4 py-2 font-medium tracking-widest uppercase transition-opacity hover:opacity-80"
              style={{
                fontFamily: 'Space Mono, monospace',
                backgroundColor: sysColor + '18',
                border: `1px solid ${sysColor}60`,
                color: sysColor,
              }}
            >
              Start Quiz →
            </button>
          </div>
        )}

        {showQuiz && lesson.quiz && (
          <QuizSection questions={lesson.quiz} sysColor={sysColor} />
        )}

        {/* Navigation */}
        <div
          className="flex items-center justify-between mt-10 pt-6"
          style={{ borderTop: '1px solid #0F2A4D' }}
        >
          <button
            onClick={() => { setLessonIndex(i => i - 1); setShowQuiz(false) }}
            disabled={lessonIndex === 0}
            className="text-xs px-4 py-2 transition-opacity disabled:opacity-20"
            style={{
              fontFamily: 'Space Mono, monospace',
              border: '1px solid #1B4F8A',
              color: '#6B9EBF',
            }}
          >
            ← Previous
          </button>
          <span className="label-mono">
            {lessonIndex + 1} / {mod.lessons.length}
          </span>
          {isLast ? (
            <a
              href="/996-trainer/learn"
              className="text-xs px-4 py-2 font-medium tracking-widest uppercase transition-opacity hover:opacity-80"
              style={{
                fontFamily: 'Space Mono, monospace',
                backgroundColor: sysColor + '18',
                border: `1px solid ${sysColor}60`,
                color: sysColor,
              }}
            >
              Complete ✓
            </a>
          ) : (
            <button
              onClick={() => { setLessonIndex(i => i + 1); setShowQuiz(false) }}
              className="text-xs px-4 py-2 font-medium tracking-widest uppercase transition-opacity hover:opacity-80"
              style={{
                fontFamily: 'Space Mono, monospace',
                backgroundColor: sysColor + '18',
                border: `1px solid ${sysColor}60`,
                color: sysColor,
              }}
            >
              Next →
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

/* ─── Content block renderer ─── */
function Block({ block, sysColor }: { block: ContentBlock; sysColor: string }) {
  switch (block.type) {
    case 'heading':
      return (
        <h3 className="text-base font-medium mt-4 mb-1" style={{ color: '#C8DDE8' }}>
          {block.content}
        </h3>
      )
    case 'text':
      return (
        <p className="text-sm leading-relaxed" style={{ color: '#7A96AA' }}>
          {block.content}
        </p>
      )
    case 'warning':
      return (
        <div
          className="flex gap-3 p-3 rounded-sm"
          style={{ backgroundColor: '#D5001C10', border: '1px solid #D5001C40' }}
        >
          <span style={{ color: '#D5001C', fontSize: 12, marginTop: 2, flexShrink: 0 }}>⚠</span>
          <p className="text-xs leading-relaxed" style={{ color: '#D9848D' }}>
            {block.content}
          </p>
        </div>
      )
    case 'tip':
      return (
        <div
          className="flex gap-3 p-3 rounded-sm"
          style={{ backgroundColor: `${sysColor}0F`, border: `1px solid ${sysColor}40` }}
        >
          <span style={{ color: sysColor, fontSize: 12, marginTop: 2, flexShrink: 0 }}>◈</span>
          <p className="text-xs leading-relaxed" style={{ color: '#A8CCDF' }}>
            {block.content}
          </p>
        </div>
      )
    case 'spec-table':
      return (
        <div className="blueprint-panel overflow-hidden">
          <table className="w-full text-xs">
            <tbody>
              {block.rows.map((row, i) => (
                <tr
                  key={i}
                  style={{
                    borderBottom: i < block.rows.length - 1 ? '1px solid #0F2A4D' : undefined,
                  }}
                >
                  <td
                    className="px-3 py-2 font-medium"
                    style={{
                      fontFamily: 'Space Mono, monospace',
                      color: '#4A6A80',
                      width: '45%',
                    }}
                  >
                    {row.label}
                  </td>
                  <td className="px-3 py-2" style={{ color: '#C8DDE8' }}>
                    {row.value}
                    {row.unit && (
                      <span className="ml-1 text-[10px]" style={{ color: '#3D5A6E' }}>
                        {row.unit}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    default:
      return null
  }
}

/* ─── Checklist ─── */
function ChecklistSection({ items, sysColor }: { items: ChecklistItem[]; sysColor: string }) {
  const [checked, setChecked] = useState<Set<string>>(new Set())

  const toggle = (id: string) =>
    setChecked(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })

  return (
    <div className="mt-8">
      <div className="flex items-center justify-between mb-4">
        <p className="label-mono" style={{ color: sysColor }}>
          Inspection Checklist
        </p>
        <span className="label-mono">
          {checked.size} / {items.length} done
        </span>
      </div>
      <div className="flex flex-col gap-2">
        {items.map(item => {
          const done = checked.has(item.id)
          return (
            <div
              key={item.id}
              className="blueprint-panel p-4 cursor-pointer transition-all duration-100"
              style={done ? { borderColor: sysColor + '60', backgroundColor: sysColor + '08' } : {}}
              onClick={() => toggle(item.id)}
            >
              <div className="flex items-start gap-3">
                <div
                  className="shrink-0 mt-0.5 flex items-center justify-center"
                  style={{
                    width: 14,
                    height: 14,
                    border: `1px solid ${done ? sysColor : '#1B4F8A'}`,
                    backgroundColor: done ? sysColor + '30' : 'transparent',
                    transition: 'all 0.1s',
                  }}
                >
                  {done && (
                    <span style={{ color: sysColor, fontSize: 9, lineHeight: 1 }}>✓</span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    className="text-xs font-medium mb-1"
                    style={{
                      color: done ? sysColor : '#C8DDE8',
                      textDecoration: done ? 'line-through' : 'none',
                    }}
                  >
                    {item.step}
                  </p>
                  {item.detail && !done && (
                    <p className="text-xs leading-relaxed" style={{ color: '#4A6A80' }}>
                      {item.detail}
                    </p>
                  )}
                  {item.warning && (
                    <div
                      className="flex gap-2 mt-2 p-2"
                      style={{ backgroundColor: '#D5001C0A', border: '1px solid #D5001C30' }}
                    >
                      <span style={{ color: '#D5001C', fontSize: 10, flexShrink: 0 }}>⚠</span>
                      <p className="text-[11px] leading-relaxed" style={{ color: '#D9848D' }}>
                        {item.warning}
                      </p>
                    </div>
                  )}
                  {item.torqueSpec && (
                    <p
                      className="text-[10px] mt-1"
                      style={{ fontFamily: 'Space Mono, monospace', color: '#3D5A6E' }}
                    >
                      TORQUE: {item.torqueSpec}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* ─── Quiz ─── */
function QuizSection({ questions, sysColor }: { questions: Question[]; sysColor: string }) {
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [submitted, setSubmitted] = useState(false)

  const score = submitted
    ? questions.filter(q => answers[q.id] === q.correctIndex).length
    : 0

  return (
    <div className="mt-8">
      <div className="flex items-center justify-between mb-4">
        <p className="label-mono" style={{ color: sysColor }}>
          Knowledge Check
        </p>
        {submitted && (
          <span
            className="label-mono"
            style={{ color: score === questions.length ? '#7EC8A0' : sysColor }}
          >
            {score} / {questions.length} correct
          </span>
        )}
      </div>

      <div className="flex flex-col gap-6">
        {questions.map((q, qi) => {
          const chosen = answers[q.id]
          const isCorrect = chosen === q.correctIndex

          return (
            <div key={q.id} className="blueprint-panel p-4">
              <p className="text-xs font-medium mb-3" style={{ color: '#C8DDE8' }}>
                <span
                  className="mr-2"
                  style={{ color: sysColor, fontFamily: 'Space Mono, monospace' }}
                >
                  Q{qi + 1}.
                </span>
                {q.question}
              </p>
              <div className="flex flex-col gap-1.5">
                {q.options.map((opt, oi) => {
                  const isChosen = chosen === oi
                  const isAnswer = oi === q.correctIndex

                  let borderColor = '#0F2A4D'
                  let bgColor = 'transparent'
                  let textColor = '#4A6A80'

                  if (submitted) {
                    if (isAnswer) {
                      borderColor = '#7EC8A0'; bgColor = '#7EC8A012'; textColor = '#7EC8A0'
                    } else if (isChosen && !isCorrect) {
                      borderColor = '#D5001C'; bgColor = '#D5001C0A'; textColor = '#D9848D'
                    }
                  } else if (isChosen) {
                    borderColor = sysColor; bgColor = sysColor + '12'; textColor = sysColor
                  }

                  return (
                    <button
                      key={oi}
                      disabled={submitted}
                      onClick={() => setAnswers(prev => ({ ...prev, [q.id]: oi }))}
                      className="text-left px-3 py-2 text-xs transition-all duration-100 disabled:cursor-default"
                      style={{
                        border: `1px solid ${borderColor}`,
                        backgroundColor: bgColor,
                        color: textColor,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: 'Space Mono, monospace',
                          marginRight: 8,
                          opacity: 0.6,
                        }}
                      >
                        {String.fromCharCode(65 + oi)}.
                      </span>
                      {opt}
                    </button>
                  )
                })}
              </div>
              {submitted && (
                <p className="text-[11px] mt-3 leading-relaxed" style={{ color: '#4A6A80' }}>
                  <span
                    style={{
                      color: sysColor,
                      fontFamily: 'Space Mono, monospace',
                      marginRight: 4,
                    }}
                  >
                    ▸
                  </span>
                  {q.explanation}
                </p>
              )}
            </div>
          )
        })}
      </div>

      {!submitted && (
        <button
          onClick={() => setSubmitted(true)}
          disabled={Object.keys(answers).length < questions.length}
          className="mt-5 w-full py-2.5 text-xs font-medium tracking-widest uppercase transition-opacity hover:opacity-80 disabled:opacity-30"
          style={{
            fontFamily: 'Space Mono, monospace',
            backgroundColor: sysColor + '18',
            border: `1px solid ${sysColor}60`,
            color: sysColor,
          }}
        >
          Submit Answers
        </button>
      )}
    </div>
  )
}
