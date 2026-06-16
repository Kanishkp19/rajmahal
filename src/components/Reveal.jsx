import { useEffect, useRef, useState } from 'react'

/**
 * Reveal — wraps content that should fade/rise into view once,
 * the first time it crosses into the viewport.
 */
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const delayClass = delay ? ` reveal-delay-${delay}` : ''

  return (
    <Tag ref={ref} className={`reveal${delayClass} ${className}${visible ? ' visible' : ''}`} {...rest}>
      {children}
    </Tag>
  )
}
