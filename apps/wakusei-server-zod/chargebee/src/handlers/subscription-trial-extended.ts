import { os } from '@orpc/server'
import { SubscriptionTrialExtendedEventSchema } from '../components'

export const postSubscriptionTrialExtended = os
  .route({
    method: 'POST',
    path: '/subscription_trial_extended',
    summary: 'Trial Extension',
    description: 'Trial Extension\n',
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionTrialExtendedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
