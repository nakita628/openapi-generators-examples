import { os } from '@orpc/server'
import { CollectionsPaymentPromiseCreatedEventSchema } from '../components'

export const postCollectionsPaymentPromiseCreated = os
  .route({
    method: 'POST',
    path: '/collections_payment_promise_created',
    summary: 'Triggered when a collections payment promise is created.',
    description:
      'Triggered when a collections payment promise is created.\nThe event content includes [`collections_payment_promise`](/docs/api/collections_payment_promises).\n',
    successDescription: 'Webhook received successfully',
  })
  .input(CollectionsPaymentPromiseCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
