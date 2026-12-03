import { os } from '@orpc/server'
import { type } from 'arktype'
import { PricingCountryResponseSchema } from '../components'

export const getGetPricingOutboundType = os
  .route({
    method: 'GET',
    path: '/get-pricing/outbound/{type}',
    tags: ['Pricing'],
    summary: 'Retrieve outbound pricing for a specific country.',
    description: 'Retrieves the pricing information based on the specified country.\n',
    successDescription: 'Pricing information for a specific country.',
  })
  .input(
    type({
      type: type('string'),
      api_key: type('string'),
      api_secret: type('string'),
      country: type('string'),
    }),
  )
  .output(PricingCountryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
