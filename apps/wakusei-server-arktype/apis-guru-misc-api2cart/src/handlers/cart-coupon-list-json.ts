import { os } from '@orpc/server'
import { type } from 'arktype'
import { ModelResponseCartCouponListSchema } from '../components'

export const getCartCouponListJson = os
  .route({
    method: 'GET',
    path: '/cart.coupon.list.json',
    tags: ['cart'],
    description: 'Get cart coupon discounts.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'page_cursor?': type('string'),
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'coupons_ids?': type('string'),
      'store_id?': type('string'),
      'date_start_from?': type('string'),
      'date_start_to?': type('string'),
      'date_end_from?': type('string'),
      'date_end_to?': type('string'),
      'avail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'lang_id?': type('string'),
      'params?': type('string'),
      'response_fields?': type('string'),
      'exclude?': type('string'),
    }),
  )
  .output(ModelResponseCartCouponListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
