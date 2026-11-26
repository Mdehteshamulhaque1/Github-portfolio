import { useEffect, useRef, useState } from 'react'
import {
  FiActivity,
  FiArrowRight,
  FiBookOpen,
  FiCheck,
  FiCpu,
  FiLayers,
  FiPlay,
  FiRotateCcw,
  FiShield,
  FiTerminal,
} from 'react-icons/fi'
import SectionHeading from '../components/SectionHeading'
import { useReducedMotion } from '../hooks/useReducedMotion'

const ICONS = {
  Cpu: FiCpu,
  Layers: FiLayers,
  BookOpen: FiBookOpen,
  Shield: FiShield,
  Terminal: FiTerminal,
  Activity: FiActivity,
}

function KeyStats({ stats }) {
  return (
    <dl className="ai-stats">
      {stats.map((s) => (
        <div key={s.label}>
          <dt>{s.label}</dt>
          <dd>{s.value}</dd>
        </div>
      ))}
    </dl>
  )
}

function AIPipeline({ stages }) {
  const [active, setActive] = useState(stages[1].id)
  const refs = useRef([])
  const index = stages.findIndex((s) => s.id === active)
  const current = stages[index]

  function onKeyDown(e, i) {
    const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!dir) return
    e.preventDefault()
    const next = (i + dir + stages.length) % stages.length
    setActive(stages[next].id)
    refs.current[next]?.focus()
  }

  return (
    <div className="ai-pipeline">
      <div className="ai-stage-tabs" role="tablist" aria-label="Stages of the AI request path">
        {stages.map((s, i) => (
          <button
            key={s.id}
            ref={(el) => (refs.current[i] = el)}
            type="button"
            role="tab"
            id={`ai-tab-${s.id}`}
            aria-selected={active === s.id}
            aria-controls="ai-stage-panel"
            tabIndex={active === s.id ? 0 : -1}
            onClick={() => setActive(s.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            <span className="ai-stage-n" aria-hidden="true">{s.n}</span>
            {s.name}
          </button>
        ))}
      </div>
      <div
        className="ai-stage-panel"
        id="ai-stage-panel"
        role="tabpanel"
        aria-labelledby={`ai-tab-${current.id}`}
        key={current.id}
      >
        <div className="ai-stage-copy">
          <h4>{current.name}</h4>
          <p>{current.detail}</p>
          <p className="ai-stage-example">
            <span aria-hidden="true">→</span> {current.example}
          </p>
        </div>
        <ul className="tags ai-stage-tags" aria-label="Built with">
          {current.tech.map((t) => (
            <li key={t} className="tag tag-dashed">{t}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function AITrace({ trace, stages, reduce }) {
  const [modeId, setModeId] = useState(trace.modes[0].id)
  const [step, setStep] = useState(-1)
  const mode = trace.modes.find((m) => m.id === modeId)
  const done = step >= mode.path.length
  const running = step >= 0 && !done
  const reached = new Set(mode.path.slice(0, step + 1))

  useEffect(() => {
    if (step < 0 || step >= mode.path.length) return
    const id = setTimeout(() => setStep((s) => s + 1), 650)
    return () => clearTimeout(id)
  }, [step, mode.path.length])

  function chooseMode(id) {
    setModeId(id)
    setStep(-1)
  }

  function run() {
    setStep(reduce ? mode.path.length : 0)
  }

  return (
    <div className="ai-trace">
      <div className="ai-trace-bar">
        <div className="chips" role="group" aria-label="Choose a kind of question">
          {trace.modes.map((m) => (
            <button
              key={m.id}
              type="button"
              className="chip"
              aria-pressed={modeId === m.id}
              onClick={() => chooseMode(m.id)}
            >
              {m.label}
            </button>
          ))}
        </div>
        <button type="button" className="btn btn-primary btn-sm" onClick={run} disabled={running}>
          {running ? <FiRotateCcw size={14} className="ai-spin" aria-hidden="true" /> : <FiPlay size={14} aria-hidden="true" />}
          {step < 0 ? 'Run trace' : 'Run again'}
        </button>
      </div>

      <p className="ai-trace-q">
        <span aria-hidden="true">Q</span> {mode.question}
      </p>

      <ol className="ai-trace-path" aria-label="Pipeline trace">
        {stages.map((s) => {
          const inPath = mode.path.includes(s.id)
          const state = step < 0 ? '' : reached.has(s.id) && !done ? 'is-current' : inPath && (done || reached.has(s.id)) ? 'is-done' : inPath ? '' : 'is-skipped'
          return (
            <li key={s.id} className={state}>
              <span className="ai-trace-dot" aria-hidden="true">
                {state === 'is-done' ? <FiCheck size={13} /> : s.n}
              </span>
              <span className="ai-trace-name">{s.name}</span>
              {step >= 0 && !inPath ? <span className="ai-trace-skip">skipped</span> : null}
            </li>
          )
        })}
      </ol>

      <div className="ai-trace-foot" aria-live="polite">
        {step < 0 ? (
          <p className="ai-trace-hint">Pick a question and run the trace to see which layers it touches.</p>
        ) : done ? (
          <p className="ai-trace-out"><b>Answer served.</b> {mode.outcome}</p>
        ) : (
          <p className="ai-trace-hint"><b>{stages.find((s) => s.id === mode.path[step]).name}:</b> {mode.notes[mode.path[step]]}</p>
        )}
      </div>
      <p className="ai-trace-note">{trace.note}</p>
    </div>
  )
}

function Capabilities({ items }) {
  return (
    <div className="ai-cards">
      {items.map((item) => {
        const Icon = ICONS[item.icon] || FiCpu
        return (
          <article key={item.title} className="ai-card">
            <div className="ai-card-top">
              <span className="ai-card-icon" aria-hidden="true"><Icon size={19} /></span>
              <span className="ai-card-metric">{item.metric}</span>
            </div>
            <h4>{item.title}</h4>
            <p>{item.body}</p>
            <ul className="tags">
              {item.tags.map((t) => (
                <li key={t} className="tag">{t}</li>
              ))}
            </ul>
          </article>
        )
      })}
    </div>
  )
}

function AISection({ ai }) {
  const reduce = useReducedMotion()

  return (
    <section id="ai" className="sec ai-sec" aria-labelledby="ai-title">
      <div className="wrap">
        <div className="ai-head">
          <div>
            <p className="ai-role">{ai.role}</p>
            <SectionHeading id="ai-title" title="AI Engineering" lede={ai.lede} />
          </div>
          <a href="#project-api-optimizer" className="link ai-head-link">
            Read the case study <FiArrowRight size={15} aria-hidden="true" />
          </a>
        </div>

        <KeyStats stats={ai.stats} />

        <div className="ai-block">
          <div className="ai-block-head">
            <h3>From question to answer, in six steps</h3>
            <p>Click a step. This is the path a real question takes through the gateway.</p>
          </div>
          <AIPipeline stages={ai.stages} />
        </div>

        <div className="ai-block">
          <div className="ai-block-head">
            <h3>Trace a question</h3>
            <p>Two questions, two very different paths through the same system.</p>
          </div>
          <AITrace trace={ai.trace} stages={ai.stages} reduce={reduce} />
        </div>

        <div className="ai-block">
          <div className="ai-block-head">
            <h3>What I build with AI</h3>
            <p>The model is one part. The system around it is the engineering.</p>
          </div>
          <Capabilities items={ai.capabilities} />
        </div>
      </div>
    </section>
  )
}

export default AISection
