import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ type: z.string(), api_key: z.string(), api_secret: z.string() }))
  .output(PricingCountriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
