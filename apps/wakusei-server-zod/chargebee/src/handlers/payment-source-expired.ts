import { os } from '@orpc/server'
import { PaymentSourceExpiredEventSchema } from '../components'

export const postPaymentSourceExpired = os
  .route({
    method: 'POST',
    path: '/payment_source_expired',
    summary: 'Triggered when the payment source for a customer has expired.',
    description: 'Triggered when the payment source for a customer has expired.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(PaymentSourceExpiredEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
