import { useMemo, useState } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'

const W = 1000
const NODE_W = 164
const NODE_H = 40
const TOP = 74
const ROW = 64
const colX = (col) => 100 + col * 200
const rowY = (row) => TOP + row * ROW

function edgePath(a, b) {
  const x1 = colX(a.col) + NODE_W / 2
  const y1 = rowY(a.row)
  const x2 = colX(b.col) - NODE_W / 2
  const y2 = rowY(b.row)
  const bend = Math.max(36, (x2 - x1) * 0.45)
  return `M${x1},${y1} C${x1 + bend},${y1} ${x2 - bend},${y2} ${x2},${y2}`
}

function PlatformMap({ projects, nodes, layers }) {
  const [selected, setSelected] = useState('all')
  const reduce = useReducedMotion()

  const byId = useMemo(() => Object.fromEntries(nodes.map((n) => [n.id, n])), [nodes])
  const maxRow = Math.max(...nodes.map((n) => n.row))
  const H = rowY(maxRow) + NODE_H / 2 + 22

  const edges = useMemo(
    () =>
      projects.flatMap((p) =>
        p.edges.map(([from, to, variant], i) => ({
          key: `${p.id}-${from}-${to}`,
          project: p.id,
          order: i,
          dashed: variant === 'miss',
          d: edgePath(byId[from], byId[to]),
          from,
          to,
        })),
      ),
    [projects, byId],
  )

  const active = selected === 'all' ? null : projects.find((p) => p.id === selected)
  const activeNodes = active ? new Set(active.edges.flat()) : null
  const usedBy = (id) =>
    projects.filter((p) => p.edges.some(([a, b]) => a === id || b === id)).map((p) => p.name)

  return (
    <figure className={`map ${active ? 'has-sel' : ''}`} aria-labelledby="map-caption">
      <div className="map-bar">
        <p className="map-title" id="map-caption">
          Both projects, layer by layer
        </p>
        <div className="chips" role="group" aria-label="Trace a project's route">
          <button type="button" className="chip" aria-pressed={selected === 'all'} onClick={() => setSelected('all')}>
            {projects.length === 2 ? 'Both' : 'All'}
          </button>
          {projects.map((p) => (
            <button
              key={p.id}
              type="button"
              className="chip"
              aria-pressed={selected === p.id}
              onClick={() => setSelected(p.id)}
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>

      <div className="map-scroll">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="map-svg"
          role="img"
          aria-label={
            active
              ? `${active.name} route: ${active.edges.map(([a, b]) => `${byId[a].label} to ${byId[b].label}`).join(', ')}`
              : 'Platform map showing how each project moves a request from its source through the edge, processing and storage layers to what it serves.'
          }
        >
          {layers.map((layer, i) => (
            <g key={layer}>
              <line className="map-lane" x1={colX(i)} x2={colX(i)} y1={40} y2={H - 8} />
              <text className="map-layer" x={colX(i)} y={22} textAnchor="middle">
                {layer}
              </text>
            </g>
          ))}

          {edges.map((e) => {
            const on = !active || e.project === active.id
            return (
              <path
                key={e.key}
                id={`edge-${e.key}`}
                d={e.d}
                className={`map-edge ${on ? 'is-on' : 'is-off'} ${e.dashed ? 'is-dashed' : ''}`}
              />
            )
          })}

          {!reduce &&
            edges
              .filter((e) => !active || e.project === active.id)
              .map((e) => (
                <circle key={`pk-${e.key}-${selected}`} r="3.6" className="map-packet">
                  <animateMotion
                    dur={e.dashed ? '2.8s' : '2.2s'}
                    repeatCount="indefinite"
                    begin={`${e.order * 0.55}s`}
                    rotate="auto"
                  >
                    <mpath href={`#edge-${e.key}`} />
                  </animateMotion>
                </circle>
              ))}

          {nodes.map((n) => {
            const on = !activeNodes || activeNodes.has(n.id)
            return (
              <g
                key={n.id}
                className={`map-node ${on ? 'is-on' : 'is-off'}`}
                transform={`translate(${colX(n.col) - NODE_W / 2} ${rowY(n.row) - NODE_H / 2})`}
              >
                <title>{`${n.label}, part of ${usedBy(n.id).join(' and ')}`}</title>
                <rect width={NODE_W} height={NODE_H} rx="9" />
                <text x={NODE_W / 2} y={NODE_H / 2 + 4.5} textAnchor="middle">
                  {n.label}
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      <figcaption className="map-caption" aria-live="polite">
        {active ? (
          <>
            <span>
              <b>{active.name}</b>: {active.kind}. {active.edges.length} hops,{' '}
              {new Set(active.edges.flat()).size} components.
            </span>
            <a href={`#project-${active.id}`} className="link">
              Read the {active.name} case study
            </a>
          </>
        ) : (
          <span>
            Moving dots are requests in flight. Pick a project to trace its route from source to what it serves.
          </span>
        )}
      </figcaption>
    </figure>
  )
}

export default PlatformMap
