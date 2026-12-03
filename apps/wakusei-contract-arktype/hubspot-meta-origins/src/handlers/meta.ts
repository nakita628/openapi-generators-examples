import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMetaNetworkOrigins202609IpRanges = os.getMetaNetworkOrigins202609IpRanges.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMetaNetworkOrigins202609IpRangesSimple =
  os.getMetaNetworkOrigins202609IpRangesSimple.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppId =
  os.getMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppId =
  os.postMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionId =
  os.deleteMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionIdTest =
  os.postMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionIdTest.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
