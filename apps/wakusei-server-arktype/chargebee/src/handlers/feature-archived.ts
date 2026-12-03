import { os } from '@orpc/server'
import { FeatureArchivedEventSchema } from '../components'

export const postFeatureArchived = os
  .route({
    method: 'POST',
    path: '/feature_archived',
    summary: 'Triggered when a `feature` status transitions to `archived`.',
    description: 'Triggered when a `feature` status transitions to `archived`.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(FeatureArchivedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
