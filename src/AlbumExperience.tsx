import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import profilePhoto from './assets/4c924047-c437-4762-921b-e5fb018a2d42.jpg'
import cvFile from './assets/CV_Sandara_G_Fillartos.pdf'


const projects = [
  { title: 'GulayGuideAI', subtitle: 'AI gardening assistant for Philippine vegetable plants', role: 'Independently conceptualized, designed, and developed an AI-assisted gardening web application; explored Laravel and database integration.', tech: 'Laravel · Gemini AI · OpenWeather API (explored)', href: 'https://github.com/darazies/GulayGuideAI.git', link: 'View repository', mark: 'GG', note: 'ADET course project' },
  { title: 'EduTrack', subtitle: 'ARCS Model-Driven Learning Progress Tracker', role: 'Contributed to research, requirements analysis, system design, prototype development, usability evaluation, and research documentation. Research involves college students from Quezon City University – San Bartolome Campus.', tech: 'ARCS Model · Technology Acceptance Model (TAM)', href: 'https://readdy.cc/preview/c22ac6ce-d4e3-4208-bce0-a96ff10e44cb/8523597/login', link: 'Open preview', mark: 'ET', note: 'Academic research project' },
  { title: 'VMMMS', subtitle: 'Vehicle Maintenance & Monitoring Management System', role: 'Project Manager and Lead Mobile Application Developer. Led planning, sprint coordination, team responsibilities, and mobile app development; contributed to offline storage and sync, UAT, and documentation. Web and mobile systems integrate with VRMS and BMS.', tech: 'React Native · Expo · SQLite · Backend services and APIs', href: 'https://github.com/Capstone-WeLinc/welinc-mobile-vrms_vmms/releases/download/v1.2.2-build7/welinc-garage.apk', link: 'Download Android app', second: 'https://staging-portal.welinc.app/login', secondLabel: 'Open integrated web app', mark: 'VM', note: 'WeLinc Logistics capstone' },
  { title: 'Leaf Life', subtitle: 'Plant care mobile application', role: 'Independently conceptualized, designed, and developed the mobile app; integrated Supabase backend and database services.', tech: 'FlutterFlow · Supabase', href: 'https://the-leaf-life-4ckp38.flutterflow.app', link: 'Open application', mark: 'LL', note: 'Free Elective course project · Independently developed' },
  { title: 'Employee Management System', subtitle: 'Employee records and administrative workflows', role: 'Contributed to interfaces, PHP backend, database design and CRUD, ERD, and documentation for employee records, attendance, payroll, departments, positions, and reports.', tech: 'HTML · CSS · JavaScript · PHP · Microsoft SQL Server', href: 'https://github.com/darazies/EMS', link: 'View repository', mark: 'EMS', note: 'Academic project · January 2026' },
  { title: 'StudPlan', subtitle: 'Student Tasks Planner Management System', role: 'Contributed to system functionality, database organization, requirements mapping, logical models, and technical documentation.', tech: 'System and database design', href: 'https://github.com/darazies/StudPlan', link: 'View repository', mark: 'SP', note: 'Academic project · July 2025' },
]

const skillGroups = [
  ['Web development', 'HTML, CSS, JavaScript · PHP fundamentals · Laravel familiarity · React / Vite exposure · Tailwind CSS'],
  ['Mobile development', 'FlutterFlow · React Native / Expo · Mobile UI and navigation · Offline-first apps'],
  ['Database management', 'SQL fundamentals · PostgreSQL / Supabase · SQLite · Database design · Stored procedures'],
  ['UI / UX design', 'UI design · UX principles · Responsive web design · Wireframing · Prototyping · Design systems'],
  ['Analysis & delivery', 'Requirements traceability · Stakeholder analysis · Agile / Scrum · Sprint planning · Team coordination'],
  ['Testing & research', 'UAT · Functional testing · Usability evaluation · Research methods · Survey design · ARCS and TAM'],
  ['Documentation', 'Software requirements · System architecture · Technical reports · User manuals · System diagrams'],
  ['Leadership & problem solving', 'Team leadership · Communication · Critical thinking · Logical reasoning · Adaptability'],
]

const toc = [
  { page: 2, title: 'The Beginning' }, { page: 3, title: 'Rooted in Curiosity' }, { page: 4, title: 'Things I’ve Learned' }, { page: 5, title: 'Things I’ve Created' },
  { page: 6, title: 'GulayGuideAI' }, { page: 7, title: 'EduTrack' }, { page: 8, title: 'VMMMS' }, { page: 9, title: 'Leaf Life' },
  { page: 10, title: 'Employee Management System' }, { page: 11, title: 'StudPlan' }, { page: 12, title: 'Growing Through Experience' }, { page: 13, title: 'Where I Continue to Grow' },
  { page: 14, title: 'Little Things That Matter' }, { page: 15, title: 'What’s Yet to Bloom' }, { page: 16, title: 'Let’s Grow Together' }, { page: 17, title: 'Back Cover' },
]

const spreads = [
  ['intro', 'about'], ['skills', 'projects'], ['gulay', 'edu'], ['vmmms', 'leaf'], ['ems', 'studplan'], ['experience', 'education'], ['achievements', 'future'], ['contact', 'back'],
] as const

function SunMark({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox="0 0 180 180" fill="none" aria-hidden="true"><g stroke="currentColor" strokeLinecap="round" strokeWidth="3.5"><path d="M90 7v23M90 150v23M7 90h23m120 0h23M31 31l17 17m84 84 17 17m0-118-17 17m-84 84-17 17"/></g><circle cx="90" cy="90" r="48" fill="#F2DCB3" stroke="currentColor" strokeWidth="3"/><circle cx="90" cy="90" r="34" fill="#F2C9D4" stroke="#D95592" strokeOpacity=".55" strokeWidth="2"/><path d="M66 83q7 8 14 0m20 0q7 8 14 0M70 98q20 24 40 0" stroke="#68514D" strokeWidth="3" strokeLinecap="round"/><circle cx="61" cy="94" r="3" fill="#D95592"/><circle cx="119" cy="94" r="3" fill="#D95592"/></svg>
}

function SunFace() {
  return <svg viewBox="0 0 100 100" fill="none" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="#F2DCB3" stroke="#B78E4E" strokeWidth="2"/><circle cx="50" cy="50" r="35" fill="#F2C9D4" stroke="#D95592" strokeOpacity=".35"/><path d="M29 44q6 7 12 0m18 0q6 7 12 0M34 58q16 19 32 0" stroke="#68514D" strokeWidth="2.6" strokeLinecap="round"/><circle cx="26" cy="53" r="2.6" fill="#D95592"/><circle cx="74" cy="53" r="2.6" fill="#D95592"/></svg>
}

function ProjectIcon({ kind, className = '' }: { kind: string; className?: string }) {
  const common = { className, viewBox: '0 0 96 96', fill: 'none', 'aria-hidden': true as const }
  if (kind === 'VM') return <svg {...common}><path d="M12 57h7l8-20h31l14 12h10c5 0 8 4 8 9v11H12V57Z" fill="#F2DCB3" stroke="currentColor" strokeWidth="3" strokeLinejoin="round"/><path d="M31 42h20v14H25l6-14Zm25 0 12 11H56V42Z" fill="#F7FBFC" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/><circle cx="29" cy="70" r="7" fill="#FFF9F0" stroke="currentColor" strokeWidth="3"/><circle cx="71" cy="70" r="7" fill="#FFF9F0" stroke="currentColor" strokeWidth="3"/><path d="M13 58h11m52-9v9" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/></svg>
  if (kind === 'LL') return <svg {...common}><path d="M48 35c-13-1-21-9-23-21 13 1 21 8 23 21Zm2 0c2-13 10-20 23-21-2 12-10 20-23 21Z" fill="#6CBAD9" stroke="currentColor" strokeWidth="3" strokeLinejoin="round"/><path d="M48 36V28m4 8V26" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/><path d="M33 38h30c-1 17-7 31-15 44-8-13-14-27-15-44Z" fill="#F2DCB3" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round"/><path d="M40 49c2 2 3 4 3 7m10-7c2 3 3 5 3 8m-13 5c2 2 3 4 3 6" stroke="#B78E4E" strokeWidth="2.5" strokeLinecap="round"/></svg>
  if (kind === 'EMS') return <svg {...common}><rect x="18" y="14" width="60" height="68" rx="9" fill="#F2C9D4" stroke="currentColor" strokeWidth="3"/><circle cx="48" cy="37" r="11" fill="#FFF9F0" stroke="currentColor" strokeWidth="3"/><path d="M29 69c2-11 9-17 19-17s17 6 19 17" fill="#6CBAD9" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/><path d="M34 76h28" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/></svg>
  if (kind === 'SP') return <svg {...common}><path d="M35 29c0-11 5-17 13-17s13 6 13 17v7H35v-7Z" fill="#F2DCB3" stroke="currentColor" strokeWidth="3" strokeLinejoin="round"/><path d="M35 27c2-11 7-15 14-15s12 4 14 15c-6-4-10-5-14-5s-8 1-14 5Z" fill="#68514D"/><path d="M42 36h12v11H42z" fill="#F2C9D4" stroke="currentColor" strokeWidth="2.5"/><path d="M25 77V65c0-11 10-18 23-18s23 7 23 18v12H25Z" fill="#6CBAD9" stroke="currentColor" strokeWidth="3" strokeLinejoin="round"/><path d="M29 61c7 0 13 2 19 7 6-5 12-7 19-7v19c-7-1-13 1-19 5-6-4-12-6-19-5V61Z" fill="#FFF9F0" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/><path d="M48 68v17m-13-10h7m12 0h7" stroke="#D95592" strokeWidth="2" strokeLinecap="round"/></svg>
  if (kind === 'ET') return <svg {...common}><path d="M14 25c12-6 24-4 34 4v47c-10-8-22-10-34-4V25Z" fill="#F2C9D4" stroke="currentColor" strokeWidth="3" strokeLinejoin="round"/><path d="M82 25c-12-6-24-4-34 4v47c10-8 22-10 34-4V25Z" fill="#F2DCB3" stroke="currentColor" strokeWidth="3" strokeLinejoin="round"/><circle cx="48" cy="39" r="8" fill="#FFF9F0" stroke="currentColor" strokeWidth="2.5"/><path d="M35 60c1-9 6-14 13-14s12 5 13 14M48 31v-8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/><path d="M22 35h7m-7 9h7m38-9h7m-7 9h7" stroke="#D95592" strokeWidth="2" strokeLinecap="round"/></svg>
  return <svg {...common}><path d="M49 77V48" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/><path d="M48 50c-2-13-11-19-24-18 1 13 9 20 24 20Zm3-9c2-12 11-18 23-17-1 12-9 19-23 19" fill="#6CBAD9" stroke="currentColor" strokeWidth="3" strokeLinejoin="round"/><path d="M36 74c4-8 12-12 22-12 8 0 13 3 17 9-4 9-11 14-21 14S40 81 36 74Z" fill="#F2C9D4" stroke="currentColor" strokeWidth="3"/><path d="M18 20h6m-3-3v6m56-3h6m-3-3v6" stroke="#D95592" strokeWidth="2.5" strokeLinecap="round"/></svg>
}

function spreadForPage(page: number) { return Math.max(0, Math.min(7, Math.floor((page - 2) / 2))) }

export default function AlbumExperience() {
  const [open, setOpen] = useState(false)
  const [spread, setSpread] = useState(0)
  const [turn, setTurn] = useState<'forward' | 'backward' | null>(null)
  const [tocOpen, setTocOpen] = useState(false)
  const [sunOpen, setSunOpen] = useState(false)
  const bookRef = useRef<HTMLDivElement>(null)
  const startX = useRef<number | null>(null)
  const busy = useRef(false)

  const flip = useCallback((direction: 'forward' | 'backward', target?: number) => {
    if (!open || busy.current) return
    const next = target ?? spread + (direction === 'forward' ? 1 : -1)
    if (next < 0 || next > 7 || next === spread) return
    busy.current = true
    setTurn(direction)
    window.setTimeout(() => {
      setSpread(next)
      setTurn(null)
      busy.current = false
    }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 30 : 760)
  }, [open, spread])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setTocOpen(false); setSunOpen(false); return }
      if (tocOpen || sunOpen) return
      if (event.key === 'ArrowRight' || event.key === 'PageDown') { event.preventDefault(); if (!open) setOpen(true); else flip('forward') }
      if (event.key === 'ArrowLeft' || event.key === 'PageUp') { event.preventDefault(); flip('backward') }
      if (event.key === 'Home') { setOpen(false); setSpread(0) }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [flip, open, tocOpen, sunOpen])

  const gotoPage = (page: number) => {
    const destination = spreadForPage(page)
    if (!open) { setOpen(true); setSpread(destination); setSunOpen(false); return }
    if (destination === spread) { setTocOpen(false); setSunOpen(false); return }
    flip(destination > spread ? 'forward' : 'backward', destination)
    setTocOpen(false)
    setSunOpen(false)
  }

  const page = spread * 2 + 2
  const activeTurnContent = turn === 'forward' ? spreads[Math.min(7, spread + 1)] : spreads[Math.max(0, spread - 1)]

  return <main className="album-app">
    <div className="album-atmosphere" aria-hidden="true"><span className="album-cloud cloud-a"/><span className="album-cloud cloud-b"/><i className="album-spark spark-a">✳</i><i className="album-spark spark-b">✧</i></div>
    <a className="album-skip" href="#album-book">Skip to album</a>
    <header className="album-topbar"><a className="album-wordmark" href="#cover" onClick={(event) => { event.preventDefault(); setOpen(false); setSpread(0) }}><span className="album-mini-leaf">✳</span> Sandara<span>.</span></a><span className="album-top-caption">A PERSONAL PORTFOLIO · 2026</span><a className="album-cv" href={cvFile} download="CV_Sandara_G_Fillartos.pdf">Download CV <span>↓</span></a></header>

    {!open ? <section className="album-cover-stage" id="cover" aria-label="Portfolio album cover">
      <div className="closed-book" ref={bookRef}>
        <div className="book-spine"/><div className="closed-pages" aria-hidden="true"><i/><i/><i/><i/><i/></div>
        <div className="cover-face"><div className="cover-border"><span className="cover-kicker">A LITTLE COLLECTION OF</span><div className="cover-sun-wrap"><span className="cover-orbit orbit-left"/><span className="cover-orbit orbit-right"/><button className="cover-sun-button" onClick={() => setSunOpen(true)} aria-label="Open sun chapter navigation"><SunMark className="cover-sun"/></button><span className="cover-flower flower-one">✿</span><span className="cover-flower flower-two">✧</span></div><h1>SANDARA<span>.</span></h1><p className="cover-script">Growing Into My Own Light.</p><p className="cover-description">A little collection of my journey through creativity, technology, and growth.</p><button className="open-album-button" onClick={() => setOpen(true)}>Open My Album <span aria-hidden="true">↗</span></button><span className="cover-owner">SANDARA G. FILLARTOS <i>·</i> 2026</span></div></div>
      </div>
      <p className="cover-prompt"><span>✧</span> A story in pages, roots, and little beginnings <span>✧</span></p>
    </section> : <section className="album-reading-stage" id="album-book" aria-label="Interactive portfolio album">
      <div className="reader-heading"><span className="reader-eyebrow">SANDARA · GROWING INTO MY OWN LIGHT</span><div className="reader-current">{toc.find((item) => item.page === page)?.title ?? 'A story in progress'}</div></div>
      <div className="album-book" ref={bookRef} onTouchStart={(event) => { startX.current = event.touches[0]?.clientX ?? null }} onTouchEnd={(event) => { const end = event.changedTouches[0]?.clientX; if (startX.current !== null && end !== undefined && Math.abs(end - startX.current) > 42) flip(end < startX.current ? 'forward' : 'backward'); startX.current = null }}>
        <div className="open-pages">
          <article className={`album-page left-page theme-${spreads[spread][0]}`} onClick={() => flip('backward')} aria-label={`Page ${page}, click to turn back`}><div className="page-inner">{renderPage(spreads[spread][0], page)}</div><span className="page-number">{String(page).padStart(2, '0')}</span><span className="page-corner corner-left" aria-hidden="true">‹</span></article>
          <article className={`album-page right-page theme-${spreads[spread][1]}`} onClick={() => flip('forward')} aria-label={`Page ${page + 1}, click to turn forward`}><div className="page-inner">{renderPage(spreads[spread][1], page + 1)}</div><span className="page-number">{String(page + 1).padStart(2, '0')}</span><span className="page-corner corner-right" aria-hidden="true">›</span></article>
          <article className={`mobile-page album-page theme-${spreads[spread][0]}`} onClick={() => flip('forward')} aria-label={`Page ${page}, tap to turn forward`}><div className="page-inner">{renderPage(spreads[spread][0], page)}</div><span className="page-number">{String(page).padStart(2, '0')}</span></article>
          {turn && activeTurnContent && <div className={`turning-sheet turning-${turn}`} aria-hidden="true"><div className={`sheet-face sheet-front theme-${turn === 'forward' ? spreads[spread][1] : spreads[spread][0]}`}>{renderPage(turn === 'forward' ? spreads[spread][1] : spreads[spread][0], turn === 'forward' ? page + 1 : page)}</div><div className={`sheet-face sheet-back theme-${turn === 'forward' ? activeTurnContent[0] : activeTurnContent[1]}`}>{renderPage(turn === 'forward' ? activeTurnContent[0] : activeTurnContent[1], turn === 'forward' ? page + 2 : page - 1)}</div></div>}
          {turn && activeTurnContent && <div className={`mobile-turning-sheet turning-${turn}`} aria-hidden="true"><div className={`sheet-face sheet-front theme-${spreads[spread][0]}`}>{renderPage(spreads[spread][0], page)}</div><div className={`sheet-face sheet-back theme-${activeTurnContent[0]}`}>{renderPage(activeTurnContent[0], turn === 'forward' ? page + 2 : page - 2)}</div></div>}
        </div>
        <div className="book-page-block" aria-hidden="true"><i/><i/><i/><i/><i/><i/></div>
      </div>
      <nav className="album-controls" aria-label="Album navigation"><button onClick={() => flip('backward')} disabled={spread === 0} aria-label="Previous spread">← <span>Previous</span></button><div className="album-progress"><span>{String(page).padStart(2, '0')}—{String(page + 1).padStart(2, '0')}</span><div><i style={{ width: `${((spread + 1) / spreads.length) * 100}%` }}/></div><span>17</span></div><button onClick={() => flip('forward')} disabled={spread === spreads.length - 1} aria-label="Next spread"><span>Next</span> →</button><button className="sun-control" onClick={() => setSunOpen(true)}><span className="sun-control-icon">☼</span>Sun map</button><button className="toc-control" onClick={() => setTocOpen(true)}>Contents <span>☷</span></button><button className="close-album-control" onClick={() => { setOpen(false); setSpread(0) }}>Close <span>⌂</span></button></nav>
      <div className="reader-hint">Click either page · swipe · use ← → keys</div>
    </section>}

    <footer className="album-footer"><span>✧ Made with curiosity and room to grow</span><span>Sandara G. Fillartos · Caloocan City, Philippines</span></footer>
    {tocOpen && <div className="album-dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setTocOpen(false) }}><section className="album-toc" role="dialog" aria-modal="true" aria-labelledby="toc-title"><button className="dialog-close" onClick={() => setTocOpen(false)} aria-label="Close contents">×</button><span className="page-kicker">A MAP OF THESE PAGES</span><h2 id="toc-title">Table of contents</h2><div className="toc-list">{toc.map((item) => <button key={item.page} onClick={() => gotoPage(item.page)}><span>{String(item.page).padStart(2, '0')}</span>{item.title}<i>↗</i></button>)}</div></section></div>}
    {sunOpen && <div className="album-dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setSunOpen(false) }}><section className="sun-dialog" role="dialog" aria-modal="true" aria-labelledby="sun-title"><button className="dialog-close" onClick={() => setSunOpen(false)} aria-label="Close sun map">×</button><span className="page-kicker">FOLLOW A RAY TO A CHAPTER</span><h2 id="sun-title">Sun map</h2><p>Each ray opens a page in my portfolio.</p><div className="sun-map-layout"><div className="sun-wheel" role="group" aria-label="Choose a portfolio chapter by sun ray"><div className="sun-wheel-core"><SunFace/></div>{toc.map((item, index) => <button className="sun-ray" key={item.page} style={{ '--ray-angle': `${index * 22.5}deg`, '--ray-counter': `${index * -22.5}deg` } as CSSProperties} onClick={() => gotoPage(item.page)} aria-label={`Ray ${index + 1}: go to ${item.title}, page ${item.page}`} title={`${item.title} · page ${item.page}`}><span>{String(index + 1).padStart(2, '0')}</span></button>)}</div><div className="sun-chapter-list">{toc.map((item, index) => <button key={item.page} onClick={() => gotoPage(item.page)}><span>{String(index + 1).padStart(2, '0')}</span><b>{item.title}</b><i>p. {String(item.page).padStart(2, '0')} ↗</i></button>)}</div></div></section></div>}
  </main>
}

function renderPage(kind: typeof spreads[number][number], _pageNumber: number) {
  if (kind === 'intro') return <><span className="page-kicker">THE BEGINNING · 01</span><h2 className="page-title">Hi, I am<br/><em>Sandara!</em></h2><p className="page-script">About Me</p><div className="intro-page-layout"><img className="album-portrait" src={profilePhoto} alt="Portrait of Sandara G. Fillartos wearing glasses and a white shirt"/><div><h3>Curious by nature.<br/>Growing through making.</h3><p>An aspiring IT professional exploring the intersection of technology, creativity, and meaningful digital experiences.</p><p>I’m a senior Bachelor of Science in Information Technology student who enjoys turning ideas into useful web and mobile applications.</p></div></div><p className="page-note">A new chapter, one small idea at a time. <span>✧</span></p></>
  if (kind === 'about') return <><span className="page-kicker">MY STORY · 02</span><h2 className="page-title">Rooted in<br/><em>curiosity.</em></h2><p className="page-lead">My path into IT is shaped by questions, collaboration, and the joy of making something useful.</p><div className="paper-note"><span className="note-pin">✧</span><p>My academic and personal projects have given me hands-on experience in development, database integration, business analysis, technical documentation, and software testing.</p></div><p>A Senior Bachelor of Science in Information Technology student with hands-on academic and personal project experience in web development, mobile application development, database management, and systems analysis. Experienced in leading software development projects, particularly as a Project Manager and Lead Mobile Application Developer for a logistics management system. Has independently conceptualized and developed mobile and web applications, demonstrating skills in application design, database integration, and problem-solving. Also knowledgeable in project management, business analysis, technical documentation, and software testing. Eager to apply technical knowledge, creativity, and leadership abilities while continuously growing as an IT professional.</p><div className="mini-facts"><span><b>STUDYING</b>BS Information Technology</span><span><b>INTERESTS</b>Project Management · Web Development · Mobile App Development</span></div></>
  if (kind === 'skills') return <><span className="page-kicker">THE TOOLS I’M GROWING · 03</span><h2 className="page-title">Things I’ve<br/><em>learned.</em></h2><p className="page-lead">A collection of skills I’m learning, practicing, and bringing together. No ratings, just honest growth.</p><div className="skill-album-grid">{skillGroups.map(([name, text], index) => <div className="album-skill" key={name}><span>{String(index + 1).padStart(2, '0')}</span><h3>{name}</h3><p>{text}</p></div>)}</div><p className="page-footnote">Also exploring: information security documentation and ISO/IEC 27001:2022 familiarity.</p></>
  if (kind === 'projects') return <><span className="page-kicker">A GALLERY OF WORK · 04</span><h2 className="page-title">Things I’ve<br/><em>created.</em></h2><p className="page-lead">Academic and personal projects, shaped by research, collaboration, and a willingness to keep learning. Open a project note for my role and tools.</p><div className="project-index-list">{projects.map((project, index) => <details className="project-index-detail" key={project.title}><summary><span className="project-index-number">{String(index + 1).padStart(2, '0')}</span><span className="project-index-icon"><ProjectIcon kind={project.mark}/></span><b>{project.title}</b><small>{project.note}</small></summary><p>{project.subtitle}. {project.role}</p><small className="project-index-tech">{project.tech}</small><a href={project.href} target="_blank" rel="noreferrer">{project.link} ↗</a>{project.second && <a href={project.second} target="_blank" rel="noreferrer">{project.secondLabel} ↗</a>}</details>)}</div></>
  if (kind === 'gulay' || kind === 'edu' || kind === 'vmmms' || kind === 'leaf' || kind === 'ems' || kind === 'studplan') { const project = projects[kind === 'gulay' ? 0 : kind === 'edu' ? 1 : kind === 'vmmms' ? 2 : kind === 'leaf' ? 3 : kind === 'ems' ? 4 : 5]; return <><span className="page-kicker">PROJECT PROFILE · {project.note.toUpperCase()}</span><div className={`project-hero-art project-art-${project.mark.toLowerCase()}`}><ProjectIcon kind={project.mark} className="project-custom-icon"/></div><h2 className="page-title project-page-title">{project.title}<em>.</em></h2><p className="project-page-subtitle">{project.subtitle}</p><div className="project-page-copy"><h3>My part in the story</h3><p>{project.role}</p><h3>Tools & ideas</h3><p>{project.tech}</p></div><div className="project-link-row"><a href={project.href} target="_blank" rel="noreferrer">{project.link} ↗</a>{project.second && <a href={project.second} target="_blank" rel="noreferrer">{project.secondLabel} ↗</a>}</div></> }
  if (kind === 'experience') return <><span className="page-kicker">PROJECT WORK · 12</span><h2 className="page-title">Growing through<br/><em>experience.</em></h2><p className="page-lead">Responsibilities and contributions across development, research, and teamwork.</p><div className="experience-page-list"><article><span>01</span><div><b>Project Manager / Lead Mobile Application Developer</b><small>VMMMS · WeLinc Logistics capstone</small><p>Managed planning, sprint activities, team coordination, and deliverables. Led React Native and Expo mobile development; contributed to offline storage and synchronization, UAT, documentation, and improvements.</p></div></article><article><span>02</span><div><b>Solo Mobile Application Developer</b><small>Leaf Life · Free Elective mobile application course project · Independently developed</small><p>Independently conceptualized, designed, and developed the app in FlutterFlow with Supabase integration.</p></div></article><article><span>03</span><div><b>Solo Web Application Developer</b><small>GulayGuideAI · ADET project</small><p>Designed and developed an AI-assisted gardening application; explored Laravel and database integration.</p></div></article><article><span>04</span><div><b>Researcher / Prototype System Developer</b><small>EduTrack · Academic research</small><p>Contributed to requirements, system design, usability evaluation, research documentation, and technical diagrams.</p></div></article></div></>
  if (kind === 'education') return <><span className="page-kicker">WHERE I CONTINUE TO GROW · 13</span><h2 className="page-title">Learning is<br/><em>the long way.</em></h2><div className="education-timeline"><article><span>2023 — 2027</span><h3>Polytechnic University of the Philippines</h3><p>Bachelor of Science in Information Technology · Don Fabian, Quezon City</p></article><article><span>2021 — 2023</span><h3>Immaculada Concepcion College</h3><p>Senior High School · STEM · Malaria, Caloocan City</p></article><article><span>2017 — 2021</span><h3>Sta. Maria National High School</h3><p>Junior High School · Special Science Class · Sta. Maria, Romblon</p></article></div></>
  if (kind === 'achievements') return <><span className="page-kicker">MILESTONES · 14</span><h2 className="page-title">Little things<br/><em>that matter.</em></h2><p className="page-lead">Small markers along a path that’s still unfolding.</p><div className="achievement-petals">{['With Honors · 2017–2020', 'With High Honors · 2020–2023', 'Best in Research, Team Category · 2023', 'First Semester Principal’s Lister · 2023', 'Dean’s Lister · 2023–2026'].map((item, index) => <div key={item}><span>{['✿','✧','❋','✳','❀'][index]}</span><p>{item}</p></div>)}</div><p className="page-script">Each one a reason to keep growing.</p></>
  if (kind === 'future') return <><span className="page-kicker">WHAT’S YET TO BLOOM · 15</span><h2 className="page-title">There’s more<br/><em>to grow.</em></h2><p className="page-lead">I’m looking forward to building thoughtful digital experiences, learning from others, and contributing to work that makes everyday tasks a little easier.</p><div className="future-garden"><span className="future-seed">✧</span><SunMark className="future-sun-mark"/><span className="future-flower">✿</span></div><div className="future-cards"><span>Keep learning through hands-on development</span><span>Grow in collaboration and research</span><span>Explore new ideas for useful projects</span></div><p className="page-footnote">These are aspirations, not claimed certifications or completed milestones.</p></>
  if (kind === 'back') return <><span className="page-kicker">BACK COVER · 17</span><div className="back-cover-mark"><SunMark className="back-cover-sun-mark"/></div><h2 className="back-cover-title">SANDARA<span>.</span></h2><p className="page-script">Thank you for turning through my little world.</p><span className="back-cover-signoff">GROWING INTO MY OWN LIGHT · 2026</span></>
  return <><span className="page-kicker">SAY HELLO · 16</span><h2 className="page-title">Let’s grow<br/><em>together.</em></h2><p className="page-lead">I’m open to thoughtful conversations, new perspectives, and opportunities to learn and contribute.</p><div className="contact-album-card"><span>01 / EMAIL</span><a href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=sandarafillartos%40gmail.com" target="_blank" rel="noreferrer">sandarafillartos@gmail.com ↗</a><span>02 / PHONE</span><a href="tel:+639187727144">+63 918 772 7144 ↗</a><span>BASED IN</span><p>Caloocan City, Philippines</p></div><a className="download-cv-page" href={cvFile} download="CV_Sandara_G_Fillartos.pdf">Download my CV <span>↓</span></a></>
}
