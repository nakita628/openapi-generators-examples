import { os } from '@orpc/server'
import { CouponSetCreatedEventSchema } from '../components'

export const postCouponSetCreated = os
  .route({
    method: 'POST',
    path: '/coupon_set_created',
    summary: 'Triggered when a coupon set is created.',
    description: 'Triggered when a coupon set is created.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(CouponSetCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
