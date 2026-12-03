import { os } from '@orpc/server'
import { SubscriptionStartedEventSchema } from '../components'

export const postSubscriptionStarted = os
  .route({
    method: 'POST',
    path: '/subscription_started',
    summary: "Triggered when a 'future' subscription gets started.",
    description: "Triggered when a 'future' subscription gets started.\n",
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionStartedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
