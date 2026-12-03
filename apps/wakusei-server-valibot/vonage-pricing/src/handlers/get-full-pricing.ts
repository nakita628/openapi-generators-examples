import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ type: v.string(), api_key: v.string(), api_secret: v.string() }))
  .output(PricingCountriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
