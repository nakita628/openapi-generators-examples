import { os } from '@orpc/server'
import { CollectionsPaymentPromiseFulfilledEventSchema } from '../components'

export const postCollectionsPaymentPromiseFulfilled = os
  .route({
    method: 'POST',
    path: '/collections_payment_promise_fulfilled',
    summary: 'Triggered when a collections payment promise is fulfilled.',
    description:
      'Triggered when a collections payment promise is fulfilled.\nThe event content includes [`collections_payment_promise`](/docs/api/collections_payment_promises).\n',
    successDescription: 'Webhook received successfully',
  })
  .input(CollectionsPaymentPromiseFulfilledEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
