import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      type: z.string(),
      api_key: z.string(),
      api_secret: z.string(),
      country: z.string(),
    }),
  )
  .output(PricingCountryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
