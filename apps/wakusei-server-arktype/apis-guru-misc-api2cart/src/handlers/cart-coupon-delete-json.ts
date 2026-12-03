import { os } from '@orpc/server'
import { type } from 'arktype'

export const deleteCartCouponDeleteJson = os
  .route({
    method: 'DELETE',
    path: '/cart.coupon.delete.json',
    tags: ['cart'],
    description: 'Delete coupon',
    successDescription: 'successful operation',
  })
  .input(type({ id: type('string'), 'store_id?': type('string') }))
  .output(
    type({
      'result?': type({ 'deleted?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
