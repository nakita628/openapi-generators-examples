import { os } from '@orpc/server'
import { SubscriptionScheduledResumptionRemovedEventSchema } from '../components'

export const postSubscriptionScheduledResumptionRemoved = os
  .route({
    method: 'POST',
    path: '/subscription_scheduled_resumption_removed',
    summary: 'Triggered when scheduled resumption is removed for the subscription.',
    description: 'Triggered when scheduled resumption is removed for the subscription.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionScheduledResumptionRemovedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
