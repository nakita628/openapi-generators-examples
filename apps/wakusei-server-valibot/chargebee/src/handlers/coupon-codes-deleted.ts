import { os } from '@orpc/server'
import { CouponCodesDeletedEventSchema } from '../components'

export const postCouponCodesDeleted = os
  .route({
    method: 'POST',
    path: '/coupon_codes_deleted',
    summary: 'Triggered when coupon codes are deleted in coupon set.',
    description: 'Triggered when coupon codes are deleted in coupon set.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(CouponCodesDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
