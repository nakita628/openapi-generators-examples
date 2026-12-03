import { os } from '@orpc/server'
import { FeatureDeletedEventSchema } from '../components'

export const postFeatureDeleted = os
  .route({
    method: 'POST',
    path: '/feature_deleted',
    summary: 'Triggered when a `feature` is deleted.',
    description: 'Triggered when a `feature` is deleted.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(FeatureDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
