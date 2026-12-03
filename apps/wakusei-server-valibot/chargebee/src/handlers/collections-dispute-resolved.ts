import { os } from '@orpc/server'
import { CollectionsDisputeResolvedEventSchema } from '../components'

export const postCollectionsDisputeResolved = os
  .route({
    method: 'POST',
    path: '/collections_dispute_resolved',
    summary: 'Triggered when a collections dispute is resolved.',
    description:
      'Triggered when a collections dispute is resolved.\nThe event content includes `collections_dispute`.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(CollectionsDisputeResolvedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
