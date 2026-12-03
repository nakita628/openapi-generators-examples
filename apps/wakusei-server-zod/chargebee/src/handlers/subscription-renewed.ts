import { os } from '@orpc/server'
import { SubscriptionRenewedEventSchema } from '../components'

export const postSubscriptionRenewed = os
  .route({
    method: 'POST',
    path: '/subscription_renewed',
    summary: 'Triggered when the subscription is renewed from the current term.',
    description: 'Triggered when the subscription is renewed from the current term.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionRenewedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
