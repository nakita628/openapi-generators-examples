import { os } from '@orpc/server'
import { SubscriptionDeletedEventSchema } from '../components'

export const postSubscriptionDeleted = os
  .route({
    method: 'POST',
    path: '/subscription_deleted',
    summary: 'Triggered when a subscription is deleted.',
    description: 'Triggered when a subscription is deleted.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
