import { os } from '@orpc/server'
import * as v from 'valibot'

export const getCartCatalogPriceRulesCountJson = os
  .route({
    method: 'GET',
    path: '/cart.catalog_price_rules.count.json',
    tags: ['cart'],
    description: 'Get count of cart catalog price rules discounts.',
    successDescription: 'successful operation',
  })
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ catalog_price_rules_count: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
