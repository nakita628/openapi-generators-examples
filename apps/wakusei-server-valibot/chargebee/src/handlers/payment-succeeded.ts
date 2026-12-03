import { os } from '@orpc/server'
import { PaymentSucceededEventSchema } from '../components'

export const postPaymentSucceeded = os
  .route({
    method: 'POST',
    path: '/payment_succeeded',
    summary: 'Triggered when the payment is successfully collected.',
    description: 'Triggered when the payment is successfully collected.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(PaymentSucceededEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
