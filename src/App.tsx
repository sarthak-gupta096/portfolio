import { useState } from 'react'
import Preview from './components/Preview'
import Contact from './components/Contact'
import { Diagram } from './components/Art'
import { caseStudies, kinds, me, moreProjects, services, steps, tools } from './data'
import type { Project } from './data'
import photo from './assets/profile.jpg'

const Links = ({ p }: { p: Project }) => (
  <p className="links">
    {p.github && <a href={p.github} target="_blank" rel="noreferrer" aria-label={`${p.title} code on GitHub`}>Code on GitHub</a>}
    {p.linkedin && <a href={p.linkedin} target="_blank" rel="noreferrer" aria-label={`${p.title} post on LinkedIn`}>Post on LinkedIn</a>}
  </p>
)

export default function App() {
  const [name, setName] = useState('')
  const [kind, setKind] = useState(kinds[0])

  return (
    <>
      <header>
        <div className="wrap">
          <a className="brand" href="#top">{me.name}</a>
          <nav>
            <a href="#services">Services</a>
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a className="btn" href="#contact">Get a quote</a>
          </nav>
        </div>
      </header>
      <main>
        <section className="hero" id="top">
          <div className="wrap hero-grid">
            <div>
              <h1>Websites and web apps, from first plan to launch</h1>
              <p className="lead">I’m Sarthak Gupta, a freelance web developer. I plan the site with you, build it, and put it online for your customers.</p>
              <div className="actions">
                <a className="btn" href="#contact">Get a quote</a>
                <a className="btn line" href="#work">See my work</a>
              </div>
            </div>
            <Preview name={name} kind={kind} onName={setName} onKind={setKind} />
          </div>
        </section>

        <section id="services">
          <div className="wrap split">
            <h2>What I can build for you</h2>
            <ul className="rows">
              {services.map(s => (
                <li key={s.what}>
                  <h3>{s.what}</h3>
                  <p>{s.detail}</p>
                  <a href={s.href}>{s.link}</a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="work" id="work">
          <div className="wrap">
            <h2>Selected work</h2>
            {caseStudies.map(p => (
              <article key={p.id} id={p.id} className="case">
                <div className="figure"><Diagram id={p.id} /></div>
                <div>
                  <h3>{p.title}</h3>
                  <p className="kind">{p.kind}, {p.when}</p>
                  <p>{p.text}</p>
                  <ul>{p.points?.map(x => <li key={x}>{x}</li>)}</ul>
                  <p className="tech">{p.tech}</p>
                  <Links p={p} />
                </div>
              </article>
            ))}
            <div className="more">
              {moreProjects.map(p => (
                <article key={p.id} id={p.id}>
                  <h3>{p.title}</h3>
                  <p className="kind">{p.kind}</p>
                  <p>{p.text}</p>
                  <p className="tech">{p.tech}</p>
                  <Links p={p} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="process">
          <div className="wrap">
            <h2>How a project runs</h2>
            <ol>
              {steps.map((s, i) => (
                <li key={s.title}>
                  <div className={`thumb t${i}`} aria-hidden="true"><i /><b /><span /><span /><span /></div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="about">
          <div className="wrap about-grid">
            <img src={photo} alt="Sarthak Gupta" width="720" height="900" />
            <div>
              <h2>About me</h2>
              <p className="lead">I study Data Science at IIT Madras and build full-stack web apps. That means the site you get can also measure, sort and report on what your customers do.</p>
              <p>I hold a B.Sc. in Computer Science from Dr. Ram Manohar Lohia Avadh University, Ayodhya. In summer 2026 I interned at Vicharanashala, the Lab for Education Design at IIT Ropar, contributing to live open-source projects.</p>
              <p>I was also Deputy Head of Prompt to Pixel, a three-round generative AI competition at Saavan ’26, IIT Madras, where I led planning and delivery.</p>
              <dl>
                {tools.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
              </dl>
            </div>
          </div>
        </section>

        <Contact name={name} />
      </main>
    </>
  )
}
