import { os } from '@orpc/server'
import { VoucherCreatedEventSchema } from '../components'

export const postVoucherCreated = os
  .route({
    method: 'POST',
    path: '/voucher_created',
    summary: 'Triggered when a Payment voucher is created.',
    description: 'Triggered when a Payment voucher is created.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(VoucherCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
