import { os } from '@orpc/server'
import * as v from 'valibot'
import { ProductVariantPriceAddSchema } from '../components'

export const postProductVariantPriceAddJson = os
  .route({
    method: 'POST',
    path: '/product.variant.price.add.json',
    tags: ['product'],
    description: 'Add some prices to the product variant.',
    successDescription: 'successful operation',
  })
  .input(ProductVariantPriceAddSchema)
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ status: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
