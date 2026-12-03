import { os } from '@orpc/server'
import * as v from 'valibot'

export const getPricingCountryCurrencyCurrency = os
  .route({
    method: 'GET',
    path: '/pricing/{country}?currency={currency}',
    tags: ['Pricing'],
    summary: 'Get Country Pricing',
  })
  .input(v.object({ country: v.string(), currency: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
