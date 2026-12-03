import { os } from '@orpc/server'
import { CouponCodesAddedEventSchema } from '../components'

export const postCouponCodesAdded = os
  .route({
    method: 'POST',
    path: '/coupon_codes_added',
    summary: 'Triggered when coupon codes are added in coupon set.',
    description: 'Triggered when coupon codes are added in coupon set.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(CouponCodesAddedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
