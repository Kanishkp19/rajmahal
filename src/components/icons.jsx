// Minimal line icons — 24x24, stroke-based, matching the carved-line
// aesthetic of the jharokha motif. Kept deliberately spare.

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export function IconPool(props) {
  return (
    <svg {...base} {...props}>
      <path d="M2 17c1.5 1.2 3 1.2 4.5 0s3-1.2 4.5 0 3 1.2 4.5 0 3-1.2 4.5 0" />
      <path d="M2 12c1.5 1.2 3 1.2 4.5 0s3-1.2 4.5 0 3 1.2 4.5 0 3-1.2 4.5 0" />
      <path d="M5 12V5.5a1.5 1.5 0 0 1 3 0M9 12V4a1.5 1.5 0 0 1 3 0M13 12V5.5a1.5 1.5 0 0 1 3 0" />
    </svg>
  )
}

export function IconGym(props) {
  return (
    <svg {...base} {...props}>
      <path d="M3 9v6M21 9v6" />
      <path d="M6 7v10M18 7v10" />
      <path d="M6 12h12" />
      <path d="M2 11v2M22 11v2" />
    </svg>
  )
}

export function IconRoomService(props) {
  return (
    <svg {...base} {...props}>
      <path d="M3 18h18" />
      <path d="M5 18a7 7 0 0 1 14 0" />
      <path d="M12 8v-2" />
      <circle cx="12" cy="4" r="0.8" fill="currentColor" />
    </svg>
  )
}

export function IconWifi(props) {
  return (
    <svg {...base} {...props}>
      <path d="M3 8.5a13 13 0 0 1 18 0" />
      <path d="M6 12a8.5 8.5 0 0 1 12 0" />
      <path d="M9 15.5a4 4 0 0 1 6 0" />
      <circle cx="12" cy="19" r="0.8" fill="currentColor" />
    </svg>
  )
}

export function IconSafe(props) {
  return (
    <svg {...base} {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="0.5" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 9v0.01M12 15v0.01M9 12h0.01M15 12h0.01" />
    </svg>
  )
}

export function IconBathtub(props) {
  return (
    <svg {...base} {...props}>
      <path d="M3 12h17a1 1 0 0 1 1 1 5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z" />
      <path d="M5 12V6a2 2 0 0 1 3.4-1.4" />
      <path d="M5 21v-1.5M18 21v-1.5" />
    </svg>
  )
}

export function IconDroplet(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3c3 4 5.5 7 5.5 10a5.5 5.5 0 0 1-11 0C6.5 10 9 7 12 3z" />
    </svg>
  )
}

export function IconClock(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  )
}

export function IconLeaf(props) {
  return (
    <svg {...base} {...props}>
      <path d="M20 4c-9 0-16 7-16 16 9 0 16-7 16-16z" />
      <path d="M5 19 14 10" />
    </svg>
  )
}

export function IconCar(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4 16V11l2-4h12l2 4v5" />
      <path d="M3 16h18v2a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H6v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" />
      <circle cx="7.5" cy="16" r="1" /><circle cx="16.5" cy="16" r="1" />
    </svg>
  )
}

export function IconSparkle(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
      <path d="M12 9a3 3 0 0 0 3 3 3 3 0 0 0-3 3 3 3 0 0 0-3-3 3 3 0 0 0 3-3z" />
    </svg>
  )
}

export function IconMapPin(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.4" />
    </svg>
  )
}

export function IconPhone(props) {
  return (
    <svg {...base} {...props}>
      <path d="M5 4h3.2l1.3 4-2 1.3a11 11 0 0 0 5.2 5.2l1.3-2 4 1.3V17a2 2 0 0 1-2 2A15 15 0 0 1 3 4a2 2 0 0 1 2-2z" />
    </svg>
  )
}

export function IconMail(props) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="1" />
      <path d="M4 6.5 12 13l8-6.5" />
    </svg>
  )
}

export function IconArrowUp(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 19V5M5 12l7-7 7 7" />
    </svg>
  )
}

export function IconTrain(props) {
  return (
    <svg {...base} {...props}>
      <rect x="4" y="3" width="16" height="13" rx="2" />
      <path d="M4 11h16" />
      <circle cx="9" cy="14" r="0.9" fill="currentColor" />
      <circle cx="15" cy="14" r="0.9" fill="currentColor" />
      <path d="M8 19l-2 2M16 19l2 2" />
    </svg>
  )
}

export function IconUsers(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="9" cy="8" r="3" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
      <path d="M16 5.2a3 3 0 0 1 0 5.8M19 20a6.5 6.5 0 0 0-3.5-5.8" />
    </svg>
  )
}

export function IconBed(props) {
  return (
    <svg {...base} {...props}>
      <path d="M3 18v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7" />
      <path d="M3 14h18M7 11V8M12 11V8" />
      <path d="M3 18v2M21 18v2" />
    </svg>
  )
}

export function IconBath(props) {
  return <IconBathtub {...props} />
}

export function IconRuler(props) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="7" width="18" height="10" rx="1" />
      <path d="M7 7v3M11 7v5M15 7v3M19 7v5" />
    </svg>
  )
}

export function IconEye(props) {
  return (
    <svg {...base} {...props}>
      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z" />
      <circle cx="12" cy="12" r="2.5" />
    </svg>
  )
}

export function IconCompass(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M15.5 8.5 13 13l-4.5 2.5L11 11z" />
    </svg>
  )
}
