import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      result: z.object({ tax_class_id: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
