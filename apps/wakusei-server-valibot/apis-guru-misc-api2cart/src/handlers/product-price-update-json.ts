import { os } from '@orpc/server'
import * as v from 'valibot'
import { ProductPriceUpdateSchema } from '../components'

export const putProductPriceUpdateJson = os
  .route({
    method: 'PUT',
    path: '/product.price.update.json',
    tags: ['product'],
    description: 'Update some prices of the product.',
    successDescription: 'successful operation',
  })
  .input(ProductPriceUpdateSchema)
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
