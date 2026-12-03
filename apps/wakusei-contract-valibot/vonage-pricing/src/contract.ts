import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
    .input(v.object({ type: v.string(), api_key: v.string(), api_secret: v.string() }))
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
      v.object({
        type: v.string(),
        api_key: v.string(),
        api_secret: v.string(),
        prefix: v.string(),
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
      v.object({
        type: v.string(),
        api_key: v.string(),
        api_secret: v.string(),
        country: v.string(),
      }),
    )
    .output(PricingCountryResponseSchema),
}
