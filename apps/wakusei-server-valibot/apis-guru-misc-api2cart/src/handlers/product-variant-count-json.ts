import { os } from '@orpc/server'
import * as v from 'valibot'

export const getProductVariantCountJson = os
  .route({
    method: 'GET',
    path: '/product.variant.count.json',
    tags: ['product'],
    description: 'Get count variants.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      created_from: v.optional(v.string()),
      created_to: v.optional(v.string()),
      modified_from: v.optional(v.string()),
      modified_to: v.optional(v.string()),
      category_id: v.optional(v.string()),
      product_id: v.string(),
      store_id: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ variants_count: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
