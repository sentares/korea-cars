'use client'

import { useEffect, useState } from 'react'

export type Theme = 'light' | 'dark' | 'system'

const STORAGE_KEY = 'koreacars-theme'

export function useTheme() {
	const [theme, setTheme] = useState<Theme>('system')

	useEffect(() => {
		try {
			const saved = localStorage.getItem(STORAGE_KEY) as Theme | null
			if (saved) setTheme(saved)
		} catch {}
	}, [])

	useEffect(() => {
		const root = document.documentElement

		function apply(t: Theme) {
			if (t === 'system') {
				const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches
				root.classList.toggle('dark', isDark)
			} else {
				root.classList.toggle('dark', t === 'dark')
			}
		}

		apply(theme)
		localStorage.setItem(STORAGE_KEY, theme)

		if (theme === 'system') {
			const m = window.matchMedia('(prefers-color-scheme: dark)')
			const handler = () => apply('system')
			m.addEventListener('change', handler)
			return () => m.removeEventListener('change', handler)
		}
	}, [theme])

	return { theme, setTheme }
}
