import { os } from '@orpc/server'
import { CollectionsDisputeUpdatedEventSchema } from '../components'

export const postCollectionsDisputeUpdated = os
  .route({
    method: 'POST',
    path: '/collections_dispute_updated',
    summary: 'Triggered when a collections dispute is updated.',
    description:
      'Triggered when a collections dispute is updated.\nThe event content includes `collections_dispute`.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(CollectionsDisputeUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
