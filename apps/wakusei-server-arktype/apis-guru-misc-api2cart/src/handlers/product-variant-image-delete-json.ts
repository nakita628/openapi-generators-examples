import { os } from '@orpc/server'
import { type } from 'arktype'

export const deleteProductVariantImageDeleteJson = os
  .route({
    method: 'DELETE',
    path: '/product.variant.image.delete.json',
    tags: ['product'],
    description: 'Delete  image to product',
    successDescription: 'successful operation',
  })
  .input(
    type({
      product_id: type('string'),
      product_variant_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string'),
      'store_id?': type('string'),
    }),
  )
  .output(
    type({
      'result?': type({ 'deleted?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
