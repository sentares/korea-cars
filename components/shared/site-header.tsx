'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useMemo } from 'react'
import { ThemeToggle } from './theme-toggle'

const links = [
	{ href: '/#about', label: 'О нас' },
	{ href: '/#mileage', label: 'Проверка пробега' },
	{ href: '/#pricing', label: 'Подписка' },
]

export function SiteHeader() {
	const pathname = usePathname()
	const prefix = useMemo(() => '/', [pathname])

	return (
		<header className='sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60'>
			<div className='mx-auto flex h-14 max-w-5xl items-center justify-between px-5'>
				<Link href='/' className='text-lg font-semibold tracking-tight'>
					KOREACARS
				</Link>

				<nav className='hidden gap-4 md:flex'>
					{links.map(l => (
						<Link
							key={l.href}
							href={`${prefix}${l.href.replace(/^\//, '')}`}
							className='text-sm text-muted-foreground hover:text-foreground transition-colors'
							prefetch={false}
						>
							{l.label}
						</Link>
					))}
				</nav>

				<div className='flex items-center gap-2'>
					<ThemeToggle />

					<Link
						href='/profile'
						className='rounded-md border px-3 py-1.5 text-sm hover:bg-accent/60'
					>
						Профиль
					</Link>
				</div>
			</div>
		</header>
	)
}
