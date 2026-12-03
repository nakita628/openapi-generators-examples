import { os } from '@orpc/server'
import { type } from 'arktype'
import { PricingCountriesResponseSchema } from '../components'

export const getGetFullPricingOutboundType = os
  .route({
    method: 'GET',
    path: '/get-full-pricing/outbound/{type}',
    tags: ['Pricing'],
    summary: 'Retrieve outbound pricing for all countries.',
    description: 'Retrieves the pricing information for all countries.\n',
    successDescription: 'Pricing response',
  })
  .input(type({ type: type('string'), api_key: type('string'), api_secret: type('string') }))
  .output(PricingCountriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
