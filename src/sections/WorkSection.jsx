import { useRef, useState } from 'react'
import { FiExternalLink, FiGithub } from 'react-icons/fi'
import SectionHeading from '../components/SectionHeading'

function Benchmark({ data }) {
  return (
    <div className="bench">
      <p className="bench-title">{data.title}</p>
      <div className="bench-grid">
        {data.metrics.map((m) => {
          const max = Math.max(m.before, m.after)
          const rows = [
            { name: data.beforeLabel, v: m.before },
            { name: data.afterLabel, v: m.after, last: true },
          ]
          return (
            <div key={m.label} className="bench-chart">
              <p className="bench-name">
                {m.label} <span>{m.better} is better</span>
              </p>
              <ul aria-hidden="true">
                {rows.map((r) => (
                  <li key={r.name} className={r.last ? 'is-last' : ''}>
                    <span className="bench-step">{r.name}</span>
                    <span className="bench-track">
                      <span className="bench-fill" style={{ width: `${Math.max((r.v / max) * 100, 1.5)}%` }} />
                    </span>
                    <span className="bench-v">
                      {r.v} {m.unit}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="bench-delta">{m.delta}</p>
            </div>
          )
        })}
      </div>
      <p className="bench-note">{data.note}</p>
      <table className="sr-only">
        <caption>{data.title}</caption>
        <thead>
          <tr>
            <th>Metric</th>
            <th>{data.beforeLabel}</th>
            <th>{data.afterLabel}</th>
          </tr>
        </thead>
        <tbody>
          {data.metrics.map((m) => (
            <tr key={m.label}>
              <td>{m.label}</td>
              <td>
                {m.before} {m.unit}
              </td>
              <td>
                {m.after} {m.unit}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Overview({ project }) {
  return (
    <div className="panel-overview">
      <div className="prose">
        <h4>The problem</h4>
        <p>{project.problem}</p>
        <h4>The approach</h4>
        <p>{project.approach}</p>
      </div>
      <div>
        <h4>Hard parts</h4>
        <ul className="list">
          {project.hardParts.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      {project.features ? (
        <div className="features">
          <h4>What is inside</h4>
          <ul className="tags">
            {project.features.map((f) => (
              <li key={f} className="tag">
                {f}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      {project.benchmark ? <Benchmark data={project.benchmark} /> : null}
    </div>
  )
}

function Flow({ project }) {
  return (
    <ol className="flow">
      {project.stages.map((s, i) => (
        <li key={s.name}>
          <span className="flow-dot" aria-hidden="true">
            {i + 1}
          </span>
          <h4>{s.name}</h4>
          <p>{s.detail}</p>
        </li>
      ))}
    </ol>
  )
}

function DataApi({ project }) {
  return (
    <div className="panel-data">
      <div>
        <h4>Data layer</h4>
        <ul className="list">
          {project.data.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <div>
        <h4>Endpoints</h4>
        <table className="api">
          <tbody>
            {project.apis.map((api) => (
              <tr key={`${api.method}-${api.path}`}>
                <td>
                  <span className={`verb verb-${api.method.toLowerCase()}`}>{api.method}</span>
                </td>
                <td>
                  <code>{api.path}</code>
                  <span className="api-detail">{api.detail}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {project.deploy ? (
        <div className="deploy">
          <h4>Deployed as {project.deploy.length} parts</h4>
          <table className="deploy-table">
            <thead>
              <tr>
                <th scope="col">Part</th>
                <th scope="col">Host</th>
                <th scope="col">Built with</th>
              </tr>
            </thead>
            <tbody>
              {project.deploy.map((d) => (
                <tr key={d.part}>
                  <td>{d.part}</td>
                  <td>{d.host}</td>
                  <td>{d.tech}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  )
}

function Writeup({ project }) {
  return (
    <div className="writeup">
      {project.writeup.map((part) => (
        <div key={part.heading}>
          <h4>{part.heading}</h4>
          <p>{part.text}</p>
        </div>
      ))}
    </div>
  )
}

function Kubernetes({ project }) {
  const k = project.kubernetes
  return (
    <div className="k8s">
      <p className="k8s-intro">{k.intro}</p>

      <ol className="k8s-chain" aria-label="Cluster layout, from client to storage">
        {k.topology.map((t) => (
          <li key={t.name}>
            <span className="k8s-node">{t.name}</span>
            <span className="k8s-sub">{t.detail}</span>
          </li>
        ))}
      </ol>

      <div className="k8s-load">
        <h4>Load test</h4>
        <p className="k8s-test">{k.test}</p>
        <div className="k8s-table-wrap">
          <table className="k8s-table">
            <thead>
              <tr>
                <th scope="col">
                  <span className="sr-only">Measure</span>
                </th>
                {k.runs.columns.map((c, i) => (
                  <th scope="col" key={c} className={i === k.runs.columns.length - 1 ? 'is-best' : ''}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {k.runs.rows.map((r) => (
                <tr key={r.label}>
                  <th scope="row">{r.label}</th>
                  {r.values.map((v, i) => (
                    <td key={i} className={i === r.values.length - 1 ? 'is-best' : ''}>
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="k8s-story">
          <b>What went wrong in run 1.</b> {k.story}
        </p>
      </div>

      <div>
        <h4>Design decisions</h4>
        <ul className="list">
          {k.decisions.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </div>

      <div>
        <h4>Screenshots</h4>
        <div className="shots">
          {k.screenshots.map((shot) => (
            <figure key={shot.src} className="shot">
              <a href={shot.src} target="_blank" rel="noreferrer" aria-label={`Open full size: ${shot.caption}`}>
                <img src={shot.src} alt={shot.alt} loading="lazy" />
              </a>
              <figcaption>{shot.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  )
}

const TABS = [
  { id: 'overview', label: 'Overview', Panel: Overview },
  { id: 'flow', label: 'Request path', Panel: Flow },
  { id: 'k8s', label: 'Kubernetes', Panel: Kubernetes },
  { id: 'data', label: 'Data and API', Panel: DataApi },
  { id: 'writeup', label: 'Decisions', Panel: Writeup },
]

function Project({ project }) {
  const [tab, setTab] = useState('overview')
  const tabRefs = useRef([])
  const tabs = TABS.filter(
    (t) => (t.id !== 'writeup' || project.writeup?.length) && (t.id !== 'k8s' || project.kubernetes),
  )
  const current = tabs.find((t) => t.id === tab) || tabs[0]
  const Panel = current.Panel

  function onKeyDown(e, i) {
    const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!dir) return
    e.preventDefault()
    const next = (i + dir + tabs.length) % tabs.length
    setTab(tabs[next].id)
    tabRefs.current[next]?.focus()
  }

  return (
    <article className="project" id={`project-${project.id}`} aria-labelledby={`${project.id}-name`}>
      <header className="project-side">
        <p className={`project-status ${project.links?.some((l) => l.primary) ? 'is-live' : ''}`}>
          <i aria-hidden="true" />
          {project.status}
          {project.period ? <span className="project-period">{project.period}</span> : null}
        </p>
        <h3 id={`${project.id}-name`} className="project-name">
          {project.name}
        </h3>
        <p className="project-kind">{project.kind}</p>
        <p className="project-summary">{project.summary}</p>
        <ul className="tags">
          {project.stack.map((t) => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
        </ul>
        <div className="project-links">
          {project.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className={`btn btn-sm ${l.primary ? 'btn-primary' : 'btn-ghost'}`}
            >
              {l.github ? <FiGithub size={15} aria-hidden="true" /> : <FiExternalLink size={15} aria-hidden="true" />}{' '}
              {l.label}
            </a>
          ))}
        </div>
        {project.linkNote ? <p className="link-note">{project.linkNote}</p> : null}
      </header>

      <div className="project-main">
        <ul className="outcomes" aria-label="Outcomes">
          {project.outcomes.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>

        <div className="tabs" role="tablist" aria-label={`${project.name} details`}>
          {tabs.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => (tabRefs.current[i] = el)}
              type="button"
              role="tab"
              id={`${project.id}-tab-${t.id}`}
              aria-selected={current.id === t.id}
              aria-controls={`${project.id}-panel`}
              tabIndex={current.id === t.id ? 0 : -1}
              onClick={() => setTab(t.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div
          className="tab-panel"
          role="tabpanel"
          id={`${project.id}-panel`}
          aria-labelledby={`${project.id}-tab-${current.id}`}
          key={current.id}
        >
          <Panel project={project} />
        </div>
      </div>
    </article>
  )
}

function WorkSection({ projects }) {
  return (
    <section id="work" className="sec" aria-labelledby="work-title">
      <div className="wrap">
        <SectionHeading
          id="work-title"
          title="Work"
          lede="Two projects, both live. Each is written up the same way: what was broken, the path a request takes through the fix, the data model and endpoints, and what changed."
        />
        {projects.map((p) => (
          <Project key={p.id} project={p} />
        ))}
      </div>
    </section>
  )
}

export default WorkSection
