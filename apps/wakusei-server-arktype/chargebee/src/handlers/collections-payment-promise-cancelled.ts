import { os } from '@orpc/server'
import { CollectionsPaymentPromiseCancelledEventSchema } from '../components'

export const postCollectionsPaymentPromiseCancelled = os
  .route({
    method: 'POST',
    path: '/collections_payment_promise_cancelled',
    summary: 'Triggered when a collections payment promise is cancelled.',
    description:
      'Triggered when a collections payment promise is cancelled.\nThe event content includes [`collections_payment_promise`](/docs/api/collections_payment_promises).\n',
    successDescription: 'Webhook received successfully',
  })
  .input(CollectionsPaymentPromiseCancelledEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
