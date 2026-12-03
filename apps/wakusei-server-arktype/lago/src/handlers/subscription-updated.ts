import { os } from '@orpc/server'
import { type } from 'arktype'
import { SubscriptionWithCustomerObjectSchema } from '../components'

export const postSubscriptionUpdated = os
  .route({
    method: 'POST',
    path: '/subscription_updated',
    summary: 'A subscription has been updated',
    description: 'A subscription has been updated',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'subscription.updated'",
      object_type: "'subscription'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      subscription: SubscriptionWithCustomerObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
