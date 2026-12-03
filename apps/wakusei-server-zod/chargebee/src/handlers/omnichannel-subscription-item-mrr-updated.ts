import { os } from '@orpc/server'
import { OmnichannelSubscriptionItemMrrUpdatedEventSchema } from '../components'

export const postOmnichannelSubscriptionItemMrrUpdated = os
  .route({
    method: 'POST',
    path: '/omnichannel_subscription_item_mrr_updated',
    summary: 'Triggered when an omnichannel subscription item mrr is updated',
    description:
      'Triggered when the MRR (Monthly Recurring Revenue) computed for an omnichannel subscription item changes, for example due to a renewal, a price or offer change, or a status transition that affects revenue.\nEach occurrence delivers a new immutable [`omnichannel_subscription_item_metric`](/docs/api/omnichannel_subscription_item_metrics) snapshot.\nThe event content includes the related [`omnichannel_subscription`](/docs/api/omnichannel_subscriptions), [`omnichannel_subscription_item`](/docs/api/omnichannel_subscription_items), and [`omnichannel_subscription_item_metric`](/docs/api/omnichannel_subscription_item_metrics).\n',
    successDescription: 'Webhook received successfully',
  })
  .input(OmnichannelSubscriptionItemMrrUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
