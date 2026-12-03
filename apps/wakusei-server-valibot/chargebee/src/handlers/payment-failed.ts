import { os } from '@orpc/server'
import { PaymentFailedEventSchema } from '../components'

export const postPaymentFailed = os
  .route({
    method: 'POST',
    path: '/payment_failed',
    summary: 'Triggered when the payment collection fails.',
    description: 'Triggered when the payment collection fails.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(PaymentFailedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
