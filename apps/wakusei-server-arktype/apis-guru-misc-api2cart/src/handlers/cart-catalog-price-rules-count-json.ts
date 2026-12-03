import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCartCatalogPriceRulesCountJson = os
  .route({
    method: 'GET',
    path: '/cart.catalog_price_rules.count.json',
    tags: ['cart'],
    description: 'Get count of cart catalog price rules discounts.',
    successDescription: 'successful operation',
  })
  .output(
    type({
      'result?': type({ 'catalog_price_rules_count?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
