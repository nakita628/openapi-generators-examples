import { os } from '@orpc/server'
import { SubscriptionResumptionScheduledEventSchema } from '../components'

export const postSubscriptionResumptionScheduled = os
  .route({
    method: 'POST',
    path: '/subscription_resumption_scheduled',
    summary: 'Triggered when the subscription is scheduled to resume.',
    description: 'Triggered when the subscription is scheduled to resume.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionResumptionScheduledEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
