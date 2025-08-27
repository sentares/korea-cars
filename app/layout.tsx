// app/layout.tsx
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({
	variable: '--font-geist-sans',
	subsets: ['latin'],
	display: 'swap',
})
const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin'],
	display: 'swap',
})

export const metadata: Metadata = {
	title: 'KOREACARS KG',
	description:
		'Первый в Кыргызстане сервис проверки пробега автомобилей из Кореи',
}

export const viewport: Viewport = {
	themeColor: [
		{ media: '(prefers-color-scheme: light)', color: '#ffffff' },
		{ media: '(prefers-color-scheme: dark)', color: '#0b0d10' },
	],
}

export default function RootLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return (
		<html lang='ru' suppressHydrationWarning>
			<head>
				<script
					id='theme-init'
					dangerouslySetInnerHTML={{
						__html: `(function(){try{
              var k='koreacars-theme';
              var s=localStorage.getItem(k); // 'light' | 'dark' | 'system' | null
              var d=window.matchMedia('(prefers-color-scheme: dark)').matches;
              var t=(s==='light'||s==='dark')?s:(d?'dark':'light');
              document.documentElement.classList.toggle('dark', t==='dark');
            }catch(e){}})();`,
					}}
				/>
			</head>

			<body
				className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
			>
				{children}
			</body>
		</html>
	)
}
