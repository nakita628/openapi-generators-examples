import { os } from '@orpc/server'
import { type } from 'arktype'
import { CouponObjectSchema } from '../components'

export const postCouponDeleted = os
  .route({
    method: 'POST',
    path: '/coupon_deleted',
    summary: 'A coupon has been deleted',
    description: 'A coupon has been deleted',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'coupon.deleted'",
      object_type: "'coupon'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      coupon: CouponObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
