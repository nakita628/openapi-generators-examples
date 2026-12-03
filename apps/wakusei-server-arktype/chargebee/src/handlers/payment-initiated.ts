import { os } from '@orpc/server'
import { PaymentInitiatedEventSchema } from '../components'

export const postPaymentInitiated = os
  .route({
    method: 'POST',
    path: '/payment_initiated',
    summary: 'Triggered when a payment is initiated via direct debit.',
    description:
      'Triggered when a payment is initiated using the `direct_debit` payment method, or when a transaction enters the `in_progress` status due to asynchronous processing at the payment gateway.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(PaymentInitiatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
