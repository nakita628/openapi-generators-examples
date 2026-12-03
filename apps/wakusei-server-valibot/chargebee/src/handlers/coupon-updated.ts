import { os } from '@orpc/server'
import { CouponUpdatedEventSchema } from '../components'

export const postCouponUpdated = os
  .route({
    method: 'POST',
    path: '/coupon_updated',
    summary: 'Triggered when a coupon is changed.',
    description: 'Triggered when a coupon is changed.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(CouponUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
