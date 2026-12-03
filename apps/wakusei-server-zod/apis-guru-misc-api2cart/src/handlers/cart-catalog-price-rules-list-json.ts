import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page_cursor: z.string().exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      ids: z.string().exactOptional(),
      params: z.string().default('id,name,description').exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
    }),
  )
  .output(ModelResponseCartCatalogPriceRulesListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
