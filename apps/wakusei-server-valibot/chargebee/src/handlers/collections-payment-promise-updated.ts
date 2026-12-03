import { os } from '@orpc/server'
import { CollectionsPaymentPromiseUpdatedEventSchema } from '../components'

export const postCollectionsPaymentPromiseUpdated = os
  .route({
    method: 'POST',
    path: '/collections_payment_promise_updated',
    summary: 'Triggered when a collections payment promise is updated.',
    description:
      'Triggered when a collections payment promise is updated.\nThe event content includes [`collections_payment_promise`](/docs/api/collections_payment_promises).\n',
    successDescription: 'Webhook received successfully',
  })
  .input(CollectionsPaymentPromiseUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
