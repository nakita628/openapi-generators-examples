import { os } from '@orpc/server'
import * as v from 'valibot'
import { ChildSchema } from '../components'

export const getProductChildItemInfoJson = os
  .route({
    method: 'GET',
    path: '/product.child_item.info.json',
    tags: ['product'],
    description: 'Get child for specific product.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      params: v.optional(v.optional(v.string(), 'force_all')),
      response_fields: v.optional(v.string()),
      exclude: v.optional(v.string()),
      product_id: v.string(),
      id: v.string(),
      store_id: v.optional(v.string()),
      lang_id: v.optional(v.string()),
      currency_id: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: ChildSchema,
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
