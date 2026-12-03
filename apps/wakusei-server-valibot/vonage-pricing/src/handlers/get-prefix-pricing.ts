import { os } from '@orpc/server'
import * as v from 'valibot'
import { PricingCountriesResponseSchema } from '../components'

export const getGetPrefixPricingOutboundType = os
  .route({
    method: 'GET',
    path: '/get-prefix-pricing/outbound/{type}',
    tags: ['Pricing'],
    summary: 'Retrieve outbound pricing for a specific dialing prefix.',
    description: 'Retrieves the pricing information based on the dialing prefix.\n',
    successDescription: 'Pricing countries response',
  })
  .input(
    v.object({ type: v.string(), api_key: v.string(), api_secret: v.string(), prefix: v.string() }),
  )
  .output(PricingCountriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
