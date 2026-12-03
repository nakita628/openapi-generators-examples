import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  SpotMarketPricesListSchema,
  SpotMarketPricesPerMetroListSchema,
  SpotPricesHistoryReportSchema,
} from '../components'

export const getMarketSpotPrices = os
  .route({
    method: 'GET',
    path: '/market/spot/prices',
    tags: ['SpotMarket'],
    summary: 'Get current spot market prices',
    description: 'Get Equinix Metal current spot market prices.',
    successDescription: 'ok',
  })
  .input(v.object({ facility: v.optional(v.string()), plan: v.optional(v.string()) }))
  .output(SpotMarketPricesListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketSpotPricesHistory = os
  .route({
    method: 'GET',
    path: '/market/spot/prices/history',
    tags: ['SpotMarket'],
    summary: 'Get spot market prices for a given period of time',
    description:
      'Get spot market prices for a given plan and facility in a fixed period of time\n\n*Note: In the `200` response, the property `datapoints` contains arrays of `[float, integer]`.*',
    successDescription: 'ok',
  })
  .input(
    v.object({
      facility: v.string(),
      plan: v.string(),
      metro: v.optional(v.string()),
      from: v.string(),
      until: v.string(),
    }),
  )
  .output(SpotPricesHistoryReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketSpotPricesMetros = os
  .route({
    method: 'GET',
    path: '/market/spot/prices/metros',
    tags: ['SpotMarket'],
    summary: 'Get current spot market prices for metros',
    description: 'Get Equinix Metal current spot market prices for all metros.',
    successDescription: 'ok',
  })
  .input(v.object({ metro: v.optional(v.string()), plan: v.optional(v.string()) }))
  .output(SpotMarketPricesPerMetroListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
