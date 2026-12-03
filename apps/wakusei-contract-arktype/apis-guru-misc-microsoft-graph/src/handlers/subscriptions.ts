import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSubscriptions = os.getSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSubscriptions = os.postSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubscriptionsSubscriptionId = os.getSubscriptionsSubscriptionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSubscriptionsSubscriptionId = os.deleteSubscriptionsSubscriptionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchSubscriptionsSubscriptionId = os.patchSubscriptionsSubscriptionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSubscriptionsSubscriptionIdMicrosoftGraphReauthorize =
  os.postSubscriptionsSubscriptionIdMicrosoftGraphReauthorize.handler(async ({ input }) => { throw new Error('Not implemented') })
