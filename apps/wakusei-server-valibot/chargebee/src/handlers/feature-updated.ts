import { os } from '@orpc/server'
import { FeatureUpdatedEventSchema } from '../components'

export const postFeatureUpdated = os
  .route({
    method: 'POST',
    path: '/feature_updated',
    summary:
      'Triggered when a `feature` is updated. Note: This event is not triggered when only the `status` of the feature has changed.',
    description:
      'Triggered when a `feature` is updated. Note: This event is not triggered when only the `status` of the feature has changed.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(FeatureUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
