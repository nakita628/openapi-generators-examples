import { os } from '@orpc/server'
import { CouponCodesUpdatedEventSchema } from '../components'

export const postCouponCodesUpdated = os
  .route({
    method: 'POST',
    path: '/coupon_codes_updated',
    summary: 'Triggered when coupon codes are updated in coupon set.',
    description: 'Triggered when coupon codes are updated in coupon set.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(CouponCodesUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
