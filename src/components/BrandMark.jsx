import { ARCH_PATH_PX } from './ArchFrame'

/** Small jharokha-arch glyph used as the Rajmahal brand mark. */
export default function BrandMark(props) {
  return (
    <svg viewBox="0 0 300 380" aria-hidden="true" {...props}>
      <path d={ARCH_PATH_PX} fill="none" stroke="currentColor" strokeWidth="14" />
      <path d="M150 80 V 200 M95 145 H 205" stroke="currentColor" strokeWidth="10" />
    </svg>
  )
}
