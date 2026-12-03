import { os } from '@orpc/server'
import { FeatureReactivatedEventSchema } from '../components'

export const postFeatureReactivated = os
  .route({
    method: 'POST',
    path: '/feature_reactivated',
    summary:
      'Triggered when a `feature` status transitions to `active` for the second time or more.',
    description:
      'Triggered when a `feature` status transitions to `active` for the second time or more.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(FeatureReactivatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
