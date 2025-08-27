'use client'

import { useTheme, type Theme } from '@/app/theme/use-theme'
import { Sun, Moon, Monitor } from 'lucide-react'
import { Button } from '../ui/button'

const order: Theme[] = ['light', 'dark']

function nextTheme(current: Theme): Theme {
	const i = order.indexOf(current)
	return order[(i + 1) % order.length]
}

export function ThemeToggle() {
	const { theme, setTheme } = useTheme()

	const Icon = theme === 'light' ? Sun : Moon

	return (
		<Button
			variant='ghost'
			onClick={() => setTheme(nextTheme(theme))}
			className='flex items-center justify-center rounded-md border size-9 hover:bg-accent/60 cursor-pointer'
			aria-label={`Сменить тему (сейчас ${theme})`}
			title={`Сменить тему (сейчас ${theme})`}
		>
			<Icon className='size-4' />
		</Button>
	)
}
