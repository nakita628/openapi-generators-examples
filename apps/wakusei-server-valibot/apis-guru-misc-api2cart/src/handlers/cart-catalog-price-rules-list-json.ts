import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      page_cursor: v.optional(v.string()),
      start: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      ids: v.optional(v.string()),
      params: v.optional(v.optional(v.string(), 'id,name,description')),
      response_fields: v.optional(v.string()),
      exclude: v.optional(v.string()),
    }),
  )
  .output(ModelResponseCartCatalogPriceRulesListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
