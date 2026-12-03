import { os } from '@orpc/server'
import * as z from 'zod'
import { SubscriptionWithCustomerObjectSchema } from '../components'

export const postSubscriptionTerminationAlert = os
  .route({
    method: 'POST',
    path: '/subscription_termination_alert',
    summary: 'A subscription will be terminated in the future',
    description: 'A subscription will be terminated in the future',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    z.object({
      webhook_type: z.literal('subscription.termination_alert'),
      object_type: z.literal('subscription'),
      organization_id: z
        .uuid()
        .meta({
          description: 'Unique identifier of the organization, created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      subscription: SubscriptionWithCustomerObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
