import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      webhook_type: "'subscription.terminated'",
      object_type: "'subscription'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      subscription: SubscriptionWithCustomerObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
