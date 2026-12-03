import { os } from '@orpc/server'
import { type } from 'arktype'
import { CouponObjectSchema } from '../components'

export const postCouponTerminated = os
  .route({
    method: 'POST',
    path: '/coupon_terminated',
    summary: 'A coupon has been terminated',
    description: 'A coupon has been terminated',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'coupon.terminated'",
      object_type: "'coupon'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      coupon: CouponObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
