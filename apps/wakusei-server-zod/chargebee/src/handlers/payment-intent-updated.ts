import { os } from '@orpc/server'
import { PaymentIntentUpdatedEventSchema } from '../components'

export const postPaymentIntentUpdated = os
  .route({
    method: 'POST',
    path: '/payment_intent_updated',
    summary: 'Triggered when a payment intent is updated.',
    description: 'Triggered when a payment intent is updated.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(PaymentIntentUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
