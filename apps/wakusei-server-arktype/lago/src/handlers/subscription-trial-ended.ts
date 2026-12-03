import { os } from '@orpc/server'
import { type } from 'arktype'
import { SubscriptionWithCustomerObjectSchema } from '../components'

export const postSubscriptionTrialEnded = os
  .route({
    method: 'POST',
    path: '/subscription_trial_ended',
    summary: 'A subscription trial period has ended',
    description: 'A subscription trial period has ended',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'subscription.trial_ended'",
      object_type: "'subscription'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      subscription: SubscriptionWithCustomerObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
