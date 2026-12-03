import { os } from '@orpc/server'
import { SubscriptionMovedInEventSchema } from '../components'

export const postSubscriptionMovedIn = os
  .route({
    method: 'POST',
    path: '/subscription_moved_in',
    summary: 'Triggered when a subscription moved from other customer',
    description:
      'Triggered when the subscription is moving in from one customer to another asynchronously.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionMovedInEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
