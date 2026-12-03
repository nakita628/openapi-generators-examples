import { os } from '@orpc/server'
import * as v from 'valibot'
import { ProductVariantPriceUpdateSchema } from '../components'

export const putProductVariantPriceUpdateJson = os
  .route({
    method: 'PUT',
    path: '/product.variant.price.update.json',
    tags: ['product'],
    description: 'Update some prices of the product variant.',
    successDescription: 'successful operation',
  })
  .input(ProductVariantPriceUpdateSchema)
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ updated_items: v.pipe(v.number(), v.integer()) })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
