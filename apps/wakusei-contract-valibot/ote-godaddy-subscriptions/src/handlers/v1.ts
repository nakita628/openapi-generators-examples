import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Subscriptions = os.getV1Subscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SubscriptionsProductGroups = os.getV1SubscriptionsProductGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1SubscriptionsSubscriptionId = os.getV1SubscriptionsSubscriptionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1SubscriptionsSubscriptionId = os.deleteV1SubscriptionsSubscriptionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1SubscriptionsSubscriptionId = os.patchV1SubscriptionsSubscriptionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
