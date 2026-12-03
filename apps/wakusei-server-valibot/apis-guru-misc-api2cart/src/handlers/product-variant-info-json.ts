import { os } from '@orpc/server'
import * as v from 'valibot'
import { ProductSchema } from '../components'

export const getProductVariantInfoJson = os
  .route({
    method: 'GET',
    path: '/product.variant.info.json',
    tags: ['product'],
    description: 'Get variant info.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      params: v.optional(v.optional(v.string(), 'id,name,description,price')),
      exclude: v.optional(v.string()),
      id: v.string(),
      store_id: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: ProductSchema,
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
