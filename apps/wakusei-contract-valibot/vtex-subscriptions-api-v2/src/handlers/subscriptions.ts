import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSubscriptions = os.getSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubscriptionsList = os.getSubscriptionsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubscriptionsSubscriptionId = os.getSubscriptionsSubscriptionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchSubscriptionsSubscriptionId = os.patchSubscriptionsSubscriptionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSubscriptionsSubscriptionIdAddresses =
  os.postSubscriptionsSubscriptionIdAddresses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSubscriptionsSubscriptionIdCancel =
  os.patchSubscriptionsSubscriptionIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubscriptionsSubscriptionIdFrequencyOptions =
  os.getSubscriptionsSubscriptionIdFrequencyOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
