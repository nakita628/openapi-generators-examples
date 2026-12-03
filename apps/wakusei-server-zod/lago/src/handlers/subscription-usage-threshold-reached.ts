import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      webhook_type: z.literal('subscription.usage_threshold_reached'),
      object_type: z.literal('subscription'),
      organization_id: z
        .uuid()
        .meta({
          description: 'Unique identifier of the organization, created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      subscription: SubscriptionWithThresholdObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
