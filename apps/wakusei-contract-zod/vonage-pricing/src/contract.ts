import { oc } from '@orpc/contract'
import * as z from 'zod'
import { PricingCountriesResponseSchema, PricingCountryResponseSchema } from './components'

export const contract = {
  getGetFullPricingOutboundType: oc
    .route({
      method: 'GET',
      path: '/get-full-pricing/outbound/{type}',
      tags: ['Pricing'],
      summary: 'Retrieve outbound pricing for all countries.',
      description: 'Retrieves the pricing information for all countries.\n',
      successDescription: 'Pricing response',
    })
    .input(z.object({ type: z.string(), api_key: z.string(), api_secret: z.string() }))
    .output(PricingCountriesResponseSchema),
  getGetPrefixPricingOutboundType: oc
    .route({
      method: 'GET',
      path: '/get-prefix-pricing/outbound/{type}',
      tags: ['Pricing'],
      summary: 'Retrieve outbound pricing for a specific dialing prefix.',
      description: 'Retrieves the pricing information based on the dialing prefix.\n',
      successDescription: 'Pricing countries response',
    })
    .input(
      z.object({
        type: z.string(),
        api_key: z.string(),
        api_secret: z.string(),
        prefix: z.string(),
      }),
    )
    .output(PricingCountriesResponseSchema),
  getGetPricingOutboundType: oc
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
    .output(PricingCountryResponseSchema),
}
