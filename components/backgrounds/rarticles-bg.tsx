'use client'

import { useEffect, useRef } from 'react'

export function Particles() {
	const ref = useRef<HTMLCanvasElement>(null)

	useEffect(() => {
		const c = ref.current!
		const ctx = c.getContext('2d')!
		let raf = 0
		let dpr = Math.max(1, window.devicePixelRatio || 1)

		const resize = () => {
			c.width = Math.floor(innerWidth * dpr)
			c.height = Math.floor(innerHeight * dpr)
		}
		resize()
		addEventListener('resize', resize)

		const N = 80
		const pts = Array.from({ length: N }, () => ({
			x: Math.random() * c.width,
			y: Math.random() * c.height,
			vx: (Math.random() - 0.5) * 0.25 * dpr,
			vy: (Math.random() - 0.5) * 0.25 * dpr,
		}))

		function oklch(l: number, c2: number, h: number, a = 1) {
			return `oklch(${l} ${c2} ${h} / ${a})`
		}

		function tick() {
			ctx.clearRect(0, 0, c.width, c.height)

			for (let i = 0; i < N; i++) {
				for (let j = i + 1; j < N; j++) {
					const dx = pts[i].x - pts[j].x
					const dy = pts[i].y - pts[j].y
					const d2 = dx * dx + dy * dy
					const max = 180 * 180 * dpr * dpr
					if (d2 < max) {
						const a = 1 - d2 / max
						ctx.strokeStyle = oklch(0.72, 0.11, 150, a * 0.35)
						ctx.lineWidth = 1 * dpr
						ctx.beginPath()
						ctx.moveTo(pts[i].x, pts[i].y)
						ctx.lineTo(pts[j].x, pts[j].y)
						ctx.stroke()
					}
				}
			}

			for (const p of pts) {
				p.x += p.vx
				p.y += p.vy
				if (p.x < 0 || p.x > c.width) p.vx *= -1
				if (p.y < 0 || p.y > c.height) p.vy *= -1

				ctx.fillStyle = oklch(0.71, 0.17, 150, 0.9)
				ctx.beginPath()
				ctx.arc(p.x, p.y, 1.6 * dpr, 0, Math.PI * 2)
				ctx.fill()
			}

			raf = requestAnimationFrame(tick)
		}
		raf = requestAnimationFrame(tick)

		return () => {
			cancelAnimationFrame(raf)
			removeEventListener('resize', resize)
		}
	}, [])

	return (
		<canvas
			ref={ref}
			className='fixed inset-0 -z-10 pointer-events-none'
			aria-hidden
		/>
	)
}
