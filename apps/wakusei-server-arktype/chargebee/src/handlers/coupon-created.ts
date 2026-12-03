import { os } from '@orpc/server'
import { CouponCreatedEventSchema } from '../components'

export const postCouponCreated = os
  .route({
    method: 'POST',
    path: '/coupon_created',
    summary: 'Triggered when a coupon is created.',
    description: 'Triggered when a coupon is created.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(CouponCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
