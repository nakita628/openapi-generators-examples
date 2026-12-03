import { os } from '@orpc/server'
import * as v from 'valibot'
import { ProductPriceAddSchema } from '../components'

export const postProductPriceAddJson = os
  .route({
    method: 'POST',
    path: '/product.price.add.json',
    tags: ['product'],
    description: 'Add some prices to the product.',
    successDescription: 'successful operation',
  })
  .input(ProductPriceAddSchema)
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
