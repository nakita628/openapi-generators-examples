import { os } from '@orpc/server'
import { CouponSetUpdatedEventSchema } from '../components'

export const postCouponSetUpdated = os
  .route({
    method: 'POST',
    path: '/coupon_set_updated',
    summary: 'Triggered when a coupon set is updated.',
    description: 'Triggered when a coupon set is updated.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(CouponSetUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
