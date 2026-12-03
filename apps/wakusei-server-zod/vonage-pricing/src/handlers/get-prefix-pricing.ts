import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({ type: z.string(), api_key: z.string(), api_secret: z.string(), prefix: z.string() }),
  )
  .output(PricingCountriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
