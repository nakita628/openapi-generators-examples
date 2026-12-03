import { os } from '@orpc/server'
import { SubscriptionRampDraftedEventSchema } from '../components'

export const postSubscriptionRampDrafted = os
  .route({
    method: 'POST',
    path: '/subscription_ramp_drafted',
    summary: 'Triggered when a ramp is drafted.',
    description: 'Triggered when a ramp is moved to draft status.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionRampDraftedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
