import { os } from '@orpc/server'
import { VoucherCreateFailedEventSchema } from '../components'

export const postVoucherCreateFailed = os
  .route({
    method: 'POST',
    path: '/voucher_create_failed',
    summary: 'Triggered when the Payment voucher Creation fails.',
    description: 'Triggered when the Payment voucher Creation fails.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(VoucherCreateFailedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
