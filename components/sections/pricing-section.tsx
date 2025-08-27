import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export function PricingSection() {
	return (
		<section id='pricing' className='section py-16'>
			<div className='mx-auto max-w-5xl px-5'>
				<h2 className='text-2xl font-semibold tracking-tight'>Подписка</h2>
				<div className='mt-6 grid gap-6 md:grid-cols-2'>
					<Card className='p-6'>
						<h3 className='text-lg font-medium'>Free</h3>
						<p className='mt-2 text-sm text-muted-foreground'>
							Базовые проверки
						</p>
						<Button className='mt-4'>Начать бесплатно</Button>
					</Card>
					<Card className='p-6'>
						<h3 className='text-lg font-medium'>Pro</h3>
						<p className='mt-2 text-sm text-muted-foreground'>
							Расширенные отчёты
						</p>
						<Button className='mt-4'>Оформить подписку</Button>
					</Card>
				</div>
			</div>
		</section>
	)
}
