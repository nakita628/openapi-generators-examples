import { os } from '@orpc/server'
import * as v from 'valibot'
import { ProductTaxAddSchema } from '../components'

export const postProductTaxAddJson = os
  .route({
    method: 'POST',
    path: '/product.tax.add.json',
    tags: ['product'],
    description: 'Add tax class and tax rate to store and assign to product.',
    successDescription: 'successful operation',
  })
  .input(ProductTaxAddSchema)
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ tax_class_id: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
