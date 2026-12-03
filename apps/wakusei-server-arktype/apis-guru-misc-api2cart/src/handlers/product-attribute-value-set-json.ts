import { os } from '@orpc/server'
import { type } from 'arktype'

export const postProductAttributeValueSetJson = os
  .route({
    method: 'POST',
    path: '/product.attribute.value.set.json',
    tags: ['product'],
    description: 'Set attribute value to product.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      product_id: type('string'),
      'attribute_id?': type('string'),
      'attribute_group_id?': type('string'),
      'attribute_name?': type('string'),
      'value?': type('string'),
      'value_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'lang_id?': type('string'),
      'store_id?': type('string'),
    }),
  )
  .output(
    type({
      'result?': type({
        'attribute_id?': 'string',
        'product_id?': 'string',
        'value_id?': 'string',
      }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
