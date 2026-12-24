import type { KindId } from '../data'

/** Illustrations for the sample sites. In plan mode, CSS turns every shape into an outline. */
export function Scene({ id }: { id: KindId }) {
  return (
    <svg viewBox="0 0 320 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {id === 'interiors' && <>
        <path d="M0 0h320v186H0z" fill="#e3c7ae" /><path d="M0 186h320v54H0z" fill="#a8643f" />
        <path d="M28 24h92v112H28z" fill="#fff" /><path d="M35 31h36v98H35zM77 31h36v98H77z" fill="#b9d9e6" />
        <path d="M184 34h44v56h-44z" fill="#fff" /><path d="M190 40h32v44h-32z" fill="#8a3d22" /><circle cx="206" cy="62" r="10" fill="#f0b48a" />
        <ellipse cx="184" cy="214" rx="122" ry="16" fill="#f3e2d1" />
        <path d="M132 118q0-16 16-16h72q16 0 16 16v58H132z" fill="#2f5d62" /><path d="M118 142q0-12 12-12t12 12v24h84v-24q0-12 12-12t12 12v56H118z" fill="#3f777c" /><path d="M142 160h84v18h-84z" fill="#5a959a" /><path d="M128 198h8v14h-8zM232 198h8v14h-8z" fill="#4b2413" />
        <path d="M285 82v128" stroke="#4b2413" strokeWidth="4" /><path d="M268 48h34l10 36h-54z" fill="#fff3da" /><path d="M268 208h34v6h-34z" fill="#4b2413" />
        <path d="M64 176q-30-24-22-54 24 16 22 54zM64 176q2-40 28-52 4 36-28 52z" fill="#4c7a52" /><path d="M48 174h32l-5 34H53z" fill="#fff" />
      </>}
      {id === 'dental' && <>
        <path d="M0 0h320v240H0z" fill="#9ed3d1" /><circle cx="166" cy="122" r="98" fill="#c6e8e6" />
        <path d="M166 74c-22-20-64-14-64 28 0 28 12 34 16 62 3 24 8 42 20 42 14 0 10-48 28-48s14 48 28 48c12 0 17-18 20-42 4-28 16-34 16-62 0-42-42-48-64-28z" fill="#fff" />
        <path d="M120 98q4-18 24-18" fill="none" stroke="#c6e8e6" strokeWidth="8" strokeLinecap="round" />
        <circle cx="262" cy="66" r="25" fill="#0c5f63" /><circle cx="262" cy="66" r="18" fill="#e9f7f6" /><path d="m254 90 9 3-34 118-10-3z" fill="#0c5f63" />
        <path d="M36 66h16v146q0 8-8 8t-8-8z" fill="#ff8f6b" /><path d="M52 30h16v46H52z" fill="#fff" /><path d="M36 26h16v52H36z" fill="#ff8f6b" />
      </>}
      {id === 'restaurant' && <>
        <path d="M0 0h320v240H0z" fill="#8f1d3a" /><path d="M0 0h320v44H0zM0 196h320v44H0z" fill="#7a1530" />
        <circle cx="160" cy="120" r="84" fill="#fff" /><circle cx="160" cy="120" r="66" fill="#f6e3d9" />
        <circle cx="146" cy="112" r="38" fill="#b5652b" /><circle cx="146" cy="112" r="32" fill="#e88a1a" /><path d="M126 108q12-14 22 0t20-2" fill="none" stroke="#fff3da" strokeWidth="5" strokeLinecap="round" /><path d="M140 126q8-10 16 0-8 8-16 0z" fill="#3f7a44" />
        <path d="M178 116q34-6 40 20-10 30-40 34-14-26 0-54z" fill="#f3cf98" /><circle cx="198" cy="136" r="5" fill="#c98b45" /><circle cx="188" cy="152" r="4" fill="#c98b45" /><circle cx="206" cy="152" r="3" fill="#c98b45" />
        <path d="M48 62h5v26h4V62h5v26h4V62h5v32q0 8-8 10v76h-8v-76q-7-2-7-10z" fill="#f3cf98" /><path d="M264 62q14 12 14 62h-8v56h-8V62z" fill="#f3cf98" />
        <circle cx="284" cy="38" r="26" fill="#d9eef2" /><circle cx="284" cy="38" r="19" fill="#f6b73c" /><circle cx="34" cy="26" r="19" fill="#fff" /><circle cx="34" cy="26" r="14" fill="#5b8a3c" />
      </>}
    </svg>
  )
}

const Box = ({ x, y, w, h = 48, t, solid }: { x: number; y: number; w: number; h?: number; t: string; solid?: boolean }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={solid ? '#1238b8' : '#fff'} stroke="#1238b8" strokeWidth="2" />
    <text x={x + w / 2} y={y + h / 2 + 6} textAnchor="middle" fontSize="18" fontWeight="600" fill={solid ? '#fff' : '#101a3a'}>{t}</text>
  </g>
)
const line = { fill: 'none', stroke: '#1238b8', strokeWidth: 2 }

/** How each case study is put together, drawn from the real architecture. */
export function Diagram({ id }: { id: string }) {
  if (id === 'jobsyncr') return (
    <svg viewBox="0 0 500 320" role="img" aria-label="Student, company and admin dashboards connect to one role-based API, which uses PostgreSQL and background jobs">
      <path d="M88 72v40h324V72M250 72v64M250 184v40M126 248v-24h248v24" {...line} />
      <Box x={14} y={24} w={148} t="Student" /><Box x={176} y={24} w={148} t="Company" /><Box x={338} y={24} w={148} t="Admin" />
      <Box x={130} y={136} w={240} t="Role-based Flask API" solid />
      <Box x={26} y={248} w={200} t="PostgreSQL" /><Box x={274} y={248} w={200} t="Redis and Celery" />
    </svg>
  )
  if (id === 'household') return (
    <svg viewBox="0 0 500 320" role="img" aria-label="Customers and professionals meet in a booking, which feeds the admin dashboard">
      <path d="M174 60h50v100M326 60h-50v100M250 208v36" {...line} />
      <Box x={14} y={36} w={160} t="Customer" /><Box x={326} y={36} w={160} t="Professional" />
      <Box x={160} y={160} w={180} t="Booking" solid /><Box x={70} y={244} w={360} t="Bookings, revenue, utilisation" />
    </svg>
  )
  return (
    <svg viewBox="0 0 500 320" role="img" aria-label="More than 1.8 million rows are cleaned, modelled and shown on a dashboard">
      <text x="14" y="124" fontSize="118" fontWeight="700" letterSpacing="-5" fill="#1238b8">1.8M+</text>
      <text x="18" y="166" fontSize="22" fill="#101a3a">rows of biometric data</text>
      <path d="M152 256h40M308 256h40" {...line} />
      <Box x={14} y={232} w={138} t="Clean" /><Box x={192} y={232} w={116} t="Model" /><Box x={348} y={232} w={138} t="Dashboard" solid />
    </svg>
  )
}
