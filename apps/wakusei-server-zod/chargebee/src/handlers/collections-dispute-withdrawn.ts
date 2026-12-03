import { os } from '@orpc/server'
import { CollectionsDisputeWithdrawnEventSchema } from '../components'

export const postCollectionsDisputeWithdrawn = os
  .route({
    method: 'POST',
    path: '/collections_dispute_withdrawn',
    summary: 'Triggered when a collections dispute is withdrawn.',
    description:
      'Triggered when a collections dispute is withdrawn.\nThe event content includes `collections_dispute`.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(CollectionsDisputeWithdrawnEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
