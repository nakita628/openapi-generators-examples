import { os } from '@orpc/server'
import { FeatureCreatedEventSchema } from '../components'

export const postFeatureCreated = os
  .route({
    method: 'POST',
    path: '/feature_created',
    summary: 'Triggered when a `feature` is created.',
    description: 'Triggered when a `feature` is created.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(FeatureCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
