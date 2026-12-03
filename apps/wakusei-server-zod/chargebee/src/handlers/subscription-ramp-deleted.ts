import { os } from '@orpc/server'
import { SubscriptionRampDeletedEventSchema } from '../components'

export const postSubscriptionRampDeleted = os
  .route({
    method: 'POST',
    path: '/subscription_ramp_deleted',
    summary: 'Triggered when a ramp is deleted.',
    description: 'Triggered when a ramp is deleted.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionRampDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
