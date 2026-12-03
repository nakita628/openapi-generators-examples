import { os } from '@orpc/server'
import * as v from 'valibot'
import { ProductAddSchema } from '../components'

export const postProductAddJson = os
  .route({
    method: 'POST',
    path: '/product.add.json',
    tags: ['product'],
    description: 'Add new product to store.',
    successDescription: 'successful operation',
  })
  .input(ProductAddSchema)
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ product_id: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
