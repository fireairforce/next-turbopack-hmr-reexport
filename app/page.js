'use client'

import { useRef, useState } from 'react'

export default function Page() {
  const first = useRef(null)
  const [values, setValues] = useState('')
  const [clicks, setClicks] = useState(0)

  async function reimport() {
    const current = await import('../lib/self-accepted')
    first.current ??= current
    setValues([first.current.read(), current.read(), current.value].join(' '))
    setClicks(n => n + 1)
  }

  return (
    <main>
      <button id="reimport" onClick={reimport}>Import again ({clicks})</button>
      <p>First namespace / Fresh import / Forwarded value</p>
      <output>{values}</output>
    </main>
  )
}
