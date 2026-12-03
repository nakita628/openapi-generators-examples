import { os } from '@orpc/server'
import { type } from 'arktype'

export const postProductOptionValueAddJson = os
  .route({
    method: 'POST',
    path: '/product.option.value.add.json',
    tags: ['product'],
    description: 'Add product option item from option.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      product_id: type('string'),
      option_id: type('string'),
      option_value: type('string'),
      'sort_order?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'clear_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      'result?': type({ 'option_value_id?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
