import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCartCouponCountJson = os
  .route({
    method: 'GET',
    path: '/cart.coupon.count.json',
    tags: ['cart'],
    description: 'Get cart coupons count.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'store_id?': type('string'),
      'date_start_from?': type('string'),
      'date_start_to?': type('string'),
      'date_end_from?': type('string'),
      'date_end_to?': type('string'),
      'avail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      'result?': type({ 'coupons_count?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
