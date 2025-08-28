import { SvgMapBG } from '@/components/backgrounds/svg-map-bg'
import CursorGlow from '@/components/shared/cursor-glow'
import { SiteHeader } from '@/components/shared/site-header'

export default function MarketingLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return (
		<>
			<SiteHeader />
			<CursorGlow />

			<SvgMapBG opacity={0.7} />

			{children}
		</>
	)
}
