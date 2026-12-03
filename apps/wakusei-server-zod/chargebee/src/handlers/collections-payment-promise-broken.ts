import { os } from '@orpc/server'
import { CollectionsPaymentPromiseBrokenEventSchema } from '../components'

export const postCollectionsPaymentPromiseBroken = os
  .route({
    method: 'POST',
    path: '/collections_payment_promise_broken',
    summary: 'Triggered when a collections payment promise is broken.',
    description:
      'Triggered when a collections payment promise is marked as broken.\nThe event content includes [`collections_payment_promise`](/docs/api/collections_payment_promises).\n',
    successDescription: 'Webhook received successfully',
  })
  .input(CollectionsPaymentPromiseBrokenEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
