import { os } from '@orpc/server'
import { SubscriptionRampAppliedEventSchema } from '../components'

export const postSubscriptionRampApplied = os
  .route({
    method: 'POST',
    path: '/subscription_ramp_applied',
    summary: 'Triggered when a ramp is applied.',
    description: 'Triggered when a ramp is executed successfully.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionRampAppliedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
