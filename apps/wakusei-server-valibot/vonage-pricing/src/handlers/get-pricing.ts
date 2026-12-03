import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      type: v.string(),
      api_key: v.string(),
      api_secret: v.string(),
      country: v.string(),
    }),
  )
  .output(PricingCountryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
