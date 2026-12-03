import { os } from '@orpc/server'
import { type } from 'arktype'
import { CartCouponAddSchema } from '../components'

export const postCartCouponAddJson = os
  .route({
    method: 'POST',
    path: '/cart.coupon.add.json',
    tags: ['cart'],
    description: 'Create new coupon',
    successDescription: 'successful operation',
  })
  .input(CartCouponAddSchema)
  .output(
    type({
      'result?': type({ 'coupon_id?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
