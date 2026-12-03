import { os } from '@orpc/server'
import { type } from 'arktype'
import { SubscriptionWithThresholdObjectSchema } from '../components'

export const postSubscriptionUsageThresholdReached = os
  .route({
    method: 'POST',
    path: '/subscription_usage_threshold_reached',
    summary: 'A usage threshold has been reached by a subscription',
    description: 'A usage threshold has been reached by a subscription',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'subscription.usage_threshold_reached'",
      object_type: "'subscription'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      subscription: SubscriptionWithThresholdObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
