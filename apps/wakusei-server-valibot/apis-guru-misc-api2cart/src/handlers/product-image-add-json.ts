import { os } from '@orpc/server'
import * as v from 'valibot'
import { ProductImageAddSchema } from '../components'

export const postProductImageAddJson = os
  .route({
    method: 'POST',
    path: '/product.image.add.json',
    tags: ['product'],
    description: 'Add image to product',
    successDescription: 'successful operation',
  })
  .input(ProductImageAddSchema)
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ id: v.string(), image_path: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
