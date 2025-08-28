'use client'

import { useEffect } from 'react'

export default function CursorGlow() {
	useEffect(() => {
		let targetX = innerWidth / 2
		let targetY = innerHeight / 2
		let currentX = targetX
		let currentY = targetY

		let rafId = 0
		let last = performance.now()

		// 0.12–0.2 — больше инерции/запаздывания (медленнее догоняет)
		// можно раздельно по осям, если хочешь чуть «тяжелее» по Y
		const smoothX = 0.2
		const smoothY = 0.4

		const onMove = (e: MouseEvent) => {
			targetX = e.clientX
			targetY = e.clientY
		}

		const animate = (t: number) => {
			const dt = Math.min((t - last) / 1000, 0.033) // до ~33мс
			last = t

			// экспоненциальное сглаживание: чем выше k, тем быстрее догоняет
			const kx = 1 - Math.pow(1 - smoothX, dt * 40)
			const ky = 1 - Math.pow(1 - smoothY, dt * 40)

			currentX += (targetX - currentX) * kx
			currentY += (targetY - currentY) * ky

			const rootStyle = document.documentElement.style
			rootStyle.setProperty('--cursor-x', `${currentX}px`)
			rootStyle.setProperty('--cursor-y', `${currentY}px`)

			rafId = requestAnimationFrame(animate)
		}

		addEventListener('mousemove', onMove, { passive: true })
		rafId = requestAnimationFrame(animate)

		return () => {
			removeEventListener('mousemove', onMove)
			cancelAnimationFrame(rafId)
		}
	}, [])

	return <div className='cursor-glow' />
}
