import { os } from '@orpc/server'
import { SubscriptionMovedOutEventSchema } from '../components'

export const postSubscriptionMovedOut = os
  .route({
    method: 'POST',
    path: '/subscription_moved_out',
    summary: 'Triggered when a subscription moved to other customer',
    description:
      'Triggered when the subscription is moving out from one customer to another asynchronously.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionMovedOutEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
