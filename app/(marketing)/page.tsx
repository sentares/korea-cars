import { AboutSection } from '@/components/sections/about-section'
import { MileageSection } from '@/components/sections/mileage-section'
import { PricingSection } from '@/components/sections/pricing-section'

export default function LandingPage() {
	return (
		<main>
			<section className='section py-20'>
				<div className='mx-auto max-w-5xl px-5'>
					<h1 className='text-3xl font-semibold tracking-tight'>
						<span className='text-primary'>KOREACARS</span> — проверка пробега
						из Кореи
					</h1>
					<p className='mt-3 text-muted-foreground'>
						Быстро, надёжно, удобно. Начните с VIN кода.
					</p>
				</div>
			</section>

			<MileageSection />
			<AboutSection />
			<PricingSection />
		</main>
	)
}
