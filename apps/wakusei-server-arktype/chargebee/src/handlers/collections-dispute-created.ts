import { os } from '@orpc/server'
import { CollectionsDisputeCreatedEventSchema } from '../components'

export const postCollectionsDisputeCreated = os
  .route({
    method: 'POST',
    path: '/collections_dispute_created',
    summary: 'Triggered when a collections dispute is created.',
    description:
      'Triggered when a collections dispute is created.\nThe event content includes `collections_dispute`.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(CollectionsDisputeCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
