import { os } from '@orpc/server'
import { PaymentSourceBusinessEntityChangedEventSchema } from '../components'

export const postPaymentSourceBusinessEntityChanged = os
  .route({
    method: 'POST',
    path: '/payment_source_business_entity_changed',
    summary: "Triggered when a payment source's business entity is changed",
    successDescription: 'Webhook received successfully',
  })
  .input(PaymentSourceBusinessEntityChangedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
