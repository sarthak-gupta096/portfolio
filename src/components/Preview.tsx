import { useCallback, useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { kinds } from '../data'
import type { Kind } from '../data'
import { Scene } from './Art'

function Site({ kind, name, mode }: { kind: Kind; name: string; mode: 'plan' | 'built' }) {
  return (
    <div className={`site ${mode}`} style={{ '--a': kind.accent, '--t': kind.tint } as CSSProperties}>
      <div className="s-nav"><b><span>{name}</span></b>{kind.links.map(l => <i key={l}><span>{l}</span></i>)}</div>
      <div className="s-hero">
        <div>
          <p className="s-head"><span>{kind.headline}</span></p>
          <p className="s-text"><span>{kind.text}</span></p>
          <p className="s-cta"><span>{kind.cta}</span></p>
        </div>
        <Scene id={kind.id} />
      </div>
      <div className="s-points">
        {kind.points.map(([a, b]) => <div key={a}><b><span>{a}</span></b><p><span>{b}</span></p></div>)}
      </div>
    </div>
  )
}

const REST = 74 // where the divider settles, in percent

interface Props {
  name: string
  kind: Kind
  onName: (name: string) => void
  onKind: (kind: Kind) => void
}

/** A sample website, finished on the left of the divider and still a plan on the right. */
export default function Preview({ name, kind, onName, onKind }: Props) {
  const [pos, setPos] = useState(0)
  const frame = useRef(0)

  // Build the site: sweep the divider from all plan to mostly finished.
  const sweep = useCallback((delay: number) => {
    cancelAnimationFrame(frame.current)
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const start = performance.now() + delay
    const tick = (now: number) => {
      const t = calm ? 1 : Math.min(1, Math.max(0, (now - start) / 1500))
      const eased = t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2
      setPos(REST * eased)
      if (t < 1) frame.current = requestAnimationFrame(tick)
    }
    frame.current = requestAnimationFrame(tick)
  }, [])

  useEffect(() => {
    sweep(700)
    return () => cancelAnimationFrame(frame.current)
  }, [sweep])

  const shown = name.trim() || kind.sampleName

  return (
    <div className="preview">
      <div className="browser">
        <div className="chrome"><span>{shown}</span></div>
        <div className="stage" style={{ '--p': `${pos}%` } as CSSProperties}>
          <div inert><Site kind={kind} name={shown} mode="plan" /></div>
          <div className="finished" inert><Site kind={kind} name={shown} mode="built" /></div>
          <input
            type="range" min="0" max="100" step="1" value={Math.round(pos)}
            aria-label="Drag to compare the plan with the finished site"
            aria-valuetext={`${Math.round(pos)}% finished`}
            onChange={e => { cancelAnimationFrame(frame.current); setPos(Number(e.target.value)) }}
          />
          <div className="divider" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m9 6-6 6 6 6M15 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.500" /></svg></div>
        </div>
        <div className="ends"><span>Finished site</span><span>Plan</span></div>
      </div>
      <div className="controls">
        <div>
          <label htmlFor="business">See it with your business name</label>
          <input id="business" value={name} maxLength={24} placeholder={kind.sampleName} autoComplete="off" onChange={e => onName(e.target.value)} />
        </div>
        <div>
          <label htmlFor="kind">Sample site</label>
          <select id="kind" value={kind.id} onChange={e => { onKind(kinds.find(k => k.id === e.target.value)!); sweep(150) }}>
            {kinds.map(k => <option key={k.id} value={k.id}>{k.label}</option>)}
          </select>
        </div>
      </div>
    </div>
  )
}
