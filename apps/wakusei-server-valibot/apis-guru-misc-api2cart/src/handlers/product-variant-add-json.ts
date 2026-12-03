import { os } from '@orpc/server'
import * as v from 'valibot'
import { ProductVariantAddSchema } from '../components'

export const postProductVariantAddJson = os
  .route({
    method: 'POST',
    path: '/product.variant.add.json',
    tags: ['product'],
    description: 'Add variant to product.',
    successDescription: 'successful operation',
  })
  .input(ProductVariantAddSchema)
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ product_variant_id: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
