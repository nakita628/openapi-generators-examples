import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'result?': type({ 'tax_class_id?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
