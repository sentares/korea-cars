import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

export function MileageSection() {
	return (
		<section id='mileage' className='section py-16'>
			<div className='mx-auto max-w-5xl px-5'>
				<h2 className='text-2xl font-semibold tracking-tight'>
					Проверка пробега
				</h2>
				<Card className='mt-4'>
					<div className='p-6 space-y-4'>
						<div className='flex gap-3'>
							<Input placeholder='Введите VIN…' />
							<Button>Проверить</Button>
						</div>
						<p className='text-sm text-muted-foreground'>
							Подписка даёт доступ к расширенной истории и отчётам.
						</p>
					</div>
				</Card>
			</div>
		</section>
	)
}
