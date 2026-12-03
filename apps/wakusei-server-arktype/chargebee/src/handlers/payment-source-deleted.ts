import { os } from '@orpc/server'
import { PaymentSourceDeletedEventSchema } from '../components'

export const postPaymentSourceDeleted = os
  .route({
    method: 'POST',
    path: '/payment_source_deleted',
    summary: 'Triggered when a payment source is deleted.',
    description: 'Triggered when a payment source is deleted.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(PaymentSourceDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
