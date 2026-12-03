import { os } from '@orpc/server'
import { SubscriptionMovementFailedEventSchema } from '../components'

export const postSubscriptionMovementFailed = os
  .route({
    method: 'POST',
    path: '/subscription_movement_failed',
    summary: 'Triggered when a subscription movement failed',
    description:
      'Triggered when the subscription movement fails during moving in or out of a subscription from one customer to another asynchronously.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionMovementFailedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
