import { os } from '@orpc/server'
import { PaymentSourceLocallyDeletedEventSchema } from '../components'

export const postPaymentSourceLocallyDeleted = os
  .route({
    method: 'POST',
    path: '/payment_source_locally_deleted',
    summary: 'Triggered when a payment source is deleted at Chargebee.',
    description: 'Triggered when a payment source is deleted at Chargebee.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(PaymentSourceLocallyDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
