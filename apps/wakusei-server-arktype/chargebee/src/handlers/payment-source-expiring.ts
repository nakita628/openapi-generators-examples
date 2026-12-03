import { os } from '@orpc/server'
import { PaymentSourceExpiringEventSchema } from '../components'

export const postPaymentSourceExpiring = os
  .route({
    method: 'POST',
    path: '/payment_source_expiring',
    summary:
      "Triggered when the customer's payment source is expiring soon. Triggered 30 days before the expiry date.",
    description:
      "Triggered when the customer's payment source is expiring soon. Triggered 30 days before the expiry date.\n",
    successDescription: 'Webhook received successfully',
  })
  .input(PaymentSourceExpiringEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
