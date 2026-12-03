import { os } from '@orpc/server'
import * as v from 'valibot'

export const postProductManufacturerAddJson = os
  .route({
    method: 'POST',
    path: '/product.manufacturer.add.json',
    tags: ['product'],
    description: 'Add manufacturer to store and assign to product',
    successDescription: 'successful operation',
  })
  .input(v.object({ product_id: v.string(), manufacturer: v.string() }))
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ manufacturer_id: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
