import { os } from '@orpc/server'
import { SubscriptionActivatedEventSchema } from '../components'

export const postSubscriptionActivated = os
  .route({
    method: 'POST',
    path: '/subscription_activated',
    summary: 'Triggered after the subscription has been moved from "Trial" to "Active" state.',
    description:
      'Triggered after the subscription has been moved from "Trial" to "Active" state.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionActivatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
