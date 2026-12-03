import { os } from '@orpc/server'
import { FeatureActivatedEventSchema } from '../components'

export const postFeatureActivated = os
  .route({
    method: 'POST',
    path: '/feature_activated',
    summary: 'Triggered when a `feature` status transitions to `active` for the first time.',
    description: 'Triggered when a `feature` status transitions to `active` for the first time.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(FeatureActivatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
