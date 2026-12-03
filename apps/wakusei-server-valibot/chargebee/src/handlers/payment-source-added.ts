import { os } from '@orpc/server'
import { PaymentSourceAddedEventSchema } from '../components'

export const postPaymentSourceAdded = os
  .route({
    method: 'POST',
    path: '/payment_source_added',
    summary: 'Triggered when a payment source is added.',
    description: 'Triggered when a payment source is added.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(PaymentSourceAddedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
