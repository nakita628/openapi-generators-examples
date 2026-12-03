import { os } from '@orpc/server'
import * as v from 'valibot'

export const deleteProductPriceDeleteJson = os
  .route({
    method: 'DELETE',
    path: '/product.price.delete.json',
    tags: ['product'],
    description: 'Delete some prices of the product',
    successDescription: 'successful operation',
  })
  .input(v.object({ product_id: v.string(), group_prices: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ deleted: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
