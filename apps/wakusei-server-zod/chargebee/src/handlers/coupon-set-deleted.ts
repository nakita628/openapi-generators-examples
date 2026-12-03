import { os } from '@orpc/server'
import { CouponSetDeletedEventSchema } from '../components'

export const postCouponSetDeleted = os
  .route({
    method: 'POST',
    path: '/coupon_set_deleted',
    summary: 'Triggered when a coupon set is deleted.',
    description: 'Triggered when a coupon set is deleted.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(CouponSetDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
