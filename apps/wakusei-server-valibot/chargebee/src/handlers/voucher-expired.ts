import { os } from '@orpc/server'
import { VoucherExpiredEventSchema } from '../components'

export const postVoucherExpired = os
  .route({
    method: 'POST',
    path: '/voucher_expired',
    summary: 'Triggered when a Payment voucher is Expired.',
    description: 'Triggered when a Payment voucher is Expired.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(VoucherExpiredEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
