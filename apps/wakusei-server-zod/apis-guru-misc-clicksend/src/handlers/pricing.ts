import { os } from '@orpc/server'
import * as z from 'zod'

export const getPricingCountryCurrencyCurrency = os
  .route({
    method: 'GET',
    path: '/pricing/{country}?currency={currency}',
    tags: ['Pricing'],
    summary: 'Get Country Pricing',
  })
  .input(z.object({ country: z.string(), currency: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
