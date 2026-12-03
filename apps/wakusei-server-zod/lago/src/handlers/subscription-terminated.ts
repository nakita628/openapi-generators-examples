import { os } from '@orpc/server'
import * as z from 'zod'
import { SubscriptionWithCustomerObjectSchema } from '../components'

export const postSubscriptionTerminated = os
  .route({
    method: 'POST',
    path: '/subscription_terminated',
    summary: 'A subscription has been terminated',
    description: 'A subscription has been terminated',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    z.object({
      webhook_type: z.literal('subscription.terminated'),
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
