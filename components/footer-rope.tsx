'use client'

import { useEffect, useRef, type PointerEvent } from 'react'

const WIDTH = 520
const POINTS = 65
const restY = (x: number) => 76 + 24 * Math.sin((x / WIDTH) * Math.PI * 6 - 0.8) + 5 * Math.sin((x / WIDTH) * Math.PI * 12)
const initialPoints = () => Array.from({ length: POINTS }, (_, index) => ({ x: index * WIDTH / (POINTS - 1), offset: 0, velocity: 0 }))
type RopePoint = ReturnType<typeof initialPoints>[number]

function ropePath(points: RopePoint[]) {
  const coordinates = points.map((point) => `${point.x.toFixed(1)} ${(restY(point.x) + point.offset).toFixed(1)}`)
  return `M ${coordinates.join(' L ')}`
}

const initialPath = ropePath(initialPoints())

export function FooterRope() {
  const svgRef = useRef<SVGSVGElement>(null)
  const pathsRef = useRef<SVGPathElement[]>([])
  const pointsRef = useRef(initialPoints())
  const frameRef = useRef<number | null>(null)
  const previousTimeRef = useRef<number | null>(null)

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const reset = () => {
      if (!motion.matches) return
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current)
      frameRef.current = null
      previousTimeRef.current = null
      pointsRef.current = initialPoints()
      pathsRef.current.forEach((path) => path.setAttribute('d', initialPath))
    }
    motion.addEventListener('change', reset)
    return () => {
      motion.removeEventListener('change', reset)
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current)
    }
  }, [])

  function animate(time: number) {
    const delta = previousTimeRef.current === null ? 1 : Math.min((time - previousTimeRef.current) / 16.67, 2)
    previousTimeRef.current = time
    const points = pointsRef.current
    const offsets = points.map((point) => point.offset)
    let energy = 0

    for (let index = 1; index < points.length - 1; index++) {
      const point = points[index]
      const tension = (offsets[index - 1] + offsets[index + 1] - 2 * offsets[index]) * 0.13
      point.velocity += (tension - point.offset * 0.035) * delta
      point.velocity *= Math.pow(0.91, delta)
      point.offset += point.velocity * delta
      energy += Math.abs(point.offset) + Math.abs(point.velocity)
    }

    const path = ropePath(points)
    pathsRef.current.forEach((element) => element.setAttribute('d', path))
    if (energy > 0.12) {
      frameRef.current = requestAnimationFrame(animate)
    } else {
      frameRef.current = null
      previousTimeRef.current = null
      pointsRef.current = initialPoints()
      pathsRef.current.forEach((element) => element.setAttribute('d', initialPath))
    }
  }

  function pushRope(event: PointerEvent<SVGSVGElement>) {
    if (event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const bounds = svgRef.current?.getBoundingClientRect()
    if (!bounds || !bounds.width || !bounds.height) return
    const x = (event.clientX - bounds.left) * WIDTH / bounds.width
    const y = (event.clientY - bounds.top) * 150 / bounds.height
    const movement = Math.max(-5, Math.min(5, event.movementY * 150 / bounds.height))
    const direction = movement || (y < restY(x) ? 0.9 : -0.9)

    pointsRef.current.forEach((point, index) => {
      if (index === 0 || index === POINTS - 1) return
      const distance = Math.abs(point.x - x)
      if (distance < 48) point.velocity += direction * (1 - distance / 48) * 0.28
    })
    if (frameRef.current === null) frameRef.current = requestAnimationFrame(animate)
  }

  const setPath = (index: number) => (element: SVGPathElement | null) => {
    if (element) pathsRef.current[index] = element
  }

  return (
    <svg ref={svgRef} className="footer-rope" viewBox="0 0 520 150" fill="none" aria-hidden="true" focusable="false" preserveAspectRatio="none" onPointerMove={pushRope}>
      <path ref={setPath(0)} className="footer-rope-shadow" d={initialPath} />
      <path ref={setPath(1)} className="footer-rope-body" d={initialPath} />
      <path ref={setPath(2)} className="footer-rope-weave" d={initialPath} />
      <path ref={setPath(3)} className="footer-rope-hit" d={initialPath} />
    </svg>
  )
}
