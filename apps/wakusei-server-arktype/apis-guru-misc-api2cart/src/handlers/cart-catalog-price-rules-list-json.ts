import { os } from '@orpc/server'
import { type } from 'arktype'
import { ModelResponseCartCatalogPriceRulesListSchema } from '../components'

export const getCartCatalogPriceRulesListJson = os
  .route({
    method: 'GET',
    path: '/cart.catalog_price_rules.list.json',
    tags: ['cart'],
    description: 'Get cart catalog price rules discounts.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'page_cursor?': type('string'),
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ids?': type('string'),
      'params?': type('string'),
      'response_fields?': type('string'),
      'exclude?': type('string'),
    }),
  )
  .output(ModelResponseCartCatalogPriceRulesListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
