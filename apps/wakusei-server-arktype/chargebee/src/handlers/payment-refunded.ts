import { os } from '@orpc/server'
import { PaymentRefundedEventSchema } from '../components'

export const postPaymentRefunded = os
  .route({
    method: 'POST',
    path: '/payment_refunded',
    summary: 'Triggered when a payment refund is made.',
    description: 'Triggered when a payment refund is made.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(PaymentRefundedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
