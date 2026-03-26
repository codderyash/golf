'use client'

import { createCheckoutSession } from '@/app/actions/stripe'
import { SubmitButton } from '@/components/submit-button'

const plans = [
  {
    name: 'Monthly Plan',
    id: 'price_monthly_mock_id',
    price: '$20',
    interval: '/month',
    features: ['Access to monthly draws', 'Track 5 recent scores', 'Select charity and contribute', 'Full dashboard access'],
  },
  {
    name: 'Yearly Plan',
    id: 'price_yearly_mock_id',
    price: '$200',
    interval: '/year',
    features: ['Access to monthly draws', 'Track 5 recent scores', 'Select charity and contribute', 'Full dashboard access', 'Save $40 compared to monthly'],
  },
]

export function PricingTable() {
  return (
    <div className="mx-auto max-w-7xl px-6 lg:px-8 py-12">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-base font-semibold leading-7 text-emerald-600">Pricing</h2>
        <p className="mt-2 text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl">
          Support charities while you play
        </p>
      </div>
      <div className="isolate mx-auto mt-10 grid max-w-md grid-cols-1 gap-8 md:max-w-2xl md:grid-cols-2 lg:max-w-4xl xl:mx-0 xl:max-w-none text-left">
        {plans.map((plan) => (
          <div key={plan.id} className="rounded-3xl p-8 ring-1 ring-zinc-200 bg-white flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-semibold leading-8 text-zinc-900">{plan.name}</h3>
              <div className="mt-4 flex items-baseline text-5xl font-bold tracking-tight text-zinc-900">
                {plan.price}
                <span className="text-lg font-semibold leading-8 tracking-normal text-zinc-500">{plan.interval}</span>
              </div>
              <ul className="mt-8 space-y-3 text-sm leading-6 text-zinc-600">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-x-3">
                    <svg className="h-6 w-5 flex-none text-emerald-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <form action={createCheckoutSession} className="mt-8">
              <input type="hidden" name="priceId" value={plan.id} />
              <SubmitButton className="bg-emerald-600 hover:bg-emerald-500 text-white w-full">
                Get Started
              </SubmitButton>
            </form>
          </div>
        ))}
      </div>
    </div>
  )
}
