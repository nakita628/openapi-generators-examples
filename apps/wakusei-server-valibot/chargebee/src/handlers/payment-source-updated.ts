import { os } from '@orpc/server'
import { PaymentSourceUpdatedEventSchema } from '../components'

export const postPaymentSourceUpdated = os
  .route({
    method: 'POST',
    path: '/payment_source_updated',
    summary: 'Triggered when the payment source is updated and also when a role is assigned to it.',
    description: 'Triggered when the payment source is updated.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(PaymentSourceUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
