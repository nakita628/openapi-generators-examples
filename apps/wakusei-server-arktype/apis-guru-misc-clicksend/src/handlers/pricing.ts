import { os } from '@orpc/server'
import { type } from 'arktype'

export const getPricingCountryCurrencyCurrency = os
  .route({
    method: 'GET',
    path: '/pricing/{country}?currency={currency}',
    tags: ['Pricing'],
    summary: 'Get Country Pricing',
  })
  .input(type({ country: type('string'), currency: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
