export function SvgMapBG({ opacity = 0.6 }: { opacity?: number }) {
	return (
		<>
			<div
				aria-hidden
				className='bg-map bg-map--blur'
				style={{ ['--map-opacity' as any]: opacity }}
			/>
			<div
				aria-hidden
				className='bg-map bg-map--sharp'
				style={{ ['--map-opacity' as any]: opacity }}
			/>
		</>
	)
}
