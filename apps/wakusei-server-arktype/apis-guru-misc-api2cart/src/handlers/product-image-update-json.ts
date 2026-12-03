import { os } from '@orpc/server'
import { type } from 'arktype'

export const putProductImageUpdateJson = os
  .route({
    method: 'PUT',
    path: '/product.image.update.json',
    tags: ['product'],
    description: 'Update details of image',
    successDescription: 'successful operation',
  })
  .input(
    type({
      product_id: type('string'),
      'image_name?': type('string'),
      'type?': type('string'),
      'label?': type('string'),
      'position?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string'),
      'store_id?': type('string'),
      'lang_id?': type('string'),
      'hidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      'result?': type({ 'updated?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
