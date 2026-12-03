import { os } from '@orpc/server'
import { CouponDeletedEventSchema } from '../components'

export const postCouponDeleted = os
  .route({
    method: 'POST',
    path: '/coupon_deleted',
    summary: 'Triggered when a coupon is deleted.',
    description: 'Triggered when a coupon is deleted.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(CouponDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
