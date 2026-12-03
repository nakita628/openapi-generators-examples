import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      type: type('string'),
      api_key: type('string'),
      api_secret: type('string'),
      prefix: type('string'),
    }),
  )
  .output(PricingCountriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
