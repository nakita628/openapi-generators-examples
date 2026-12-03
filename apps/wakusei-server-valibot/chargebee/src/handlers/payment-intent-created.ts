import { os } from '@orpc/server'
import { PaymentIntentCreatedEventSchema } from '../components'

export const postPaymentIntentCreated = os
  .route({
    method: 'POST',
    path: '/payment_intent_created',
    summary: 'Triggered when a payment intent is created.',
    description: 'Triggered when a payment intent is created.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(PaymentIntentCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
