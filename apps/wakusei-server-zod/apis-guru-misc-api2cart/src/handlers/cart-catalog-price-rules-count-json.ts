import { os } from '@orpc/server'
import * as z from 'zod'

export const getCartCatalogPriceRulesCountJson = os
  .route({
    method: 'GET',
    path: '/cart.catalog_price_rules.count.json',
    tags: ['cart'],
    description: 'Get count of cart catalog price rules discounts.',
    successDescription: 'successful operation',
  })
  .output(
    z.object({
      result: z.object({ catalog_price_rules_count: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
