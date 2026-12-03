import { os } from '@orpc/server'
import { SubscriptionItemsRenewedEventSchema } from '../components'

export const postSubscriptionItemsRenewed = os
  .route({
    method: 'POST',
    path: '/subscription_items_renewed',
    summary: 'Triggered when one or more Subscription Items are renewed',
    description: 'Triggered when one or more subscription items are renewed.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionItemsRenewedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
