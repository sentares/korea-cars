import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

export function MileageSection() {
	return (
		<section id='mileage' className='section py-1'>
			<div className='mx-auto max-w-5xl px-5'>
				<h2 className='text-2xl font-semibold tracking-tight'>
					Проверка пробега
				</h2>
				<Card className='mt-4'>
					<div className='py-6 space-y-4'>
						<div className='flex gap-3 items-center'>
							<Input
								placeholder='Введите VIN…'
								className='p-2 border rounded-md'
							/>
							<Button className=''>Проверить</Button>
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
