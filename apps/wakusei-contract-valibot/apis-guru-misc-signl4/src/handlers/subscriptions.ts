import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSubscriptions = os.getSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubscriptionsSubscriptionId = os.getSubscriptionsSubscriptionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSubscriptionsSubscriptionIdChannelPrices =
  os.getSubscriptionsSubscriptionIdChannelPrices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubscriptionsSubscriptionIdFeatures =
  os.getSubscriptionsSubscriptionIdFeatures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubscriptionsSubscriptionIdPrepaidBalance =
  os.getSubscriptionsSubscriptionIdPrepaidBalance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubscriptionsSubscriptionIdPrepaidSettings =
  os.getSubscriptionsSubscriptionIdPrepaidSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSubscriptionsSubscriptionIdPrepaidSettings =
  os.putSubscriptionsSubscriptionIdPrepaidSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubscriptionsSubscriptionIdPrepaidTransactions =
  os.getSubscriptionsSubscriptionIdPrepaidTransactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSubscriptionsSubscriptionIdProfile =
  os.putSubscriptionsSubscriptionIdProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubscriptionsSubscriptionIdTeams = os.getSubscriptionsSubscriptionIdTeams.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSubscriptionsSubscriptionIdUserLicenses =
  os.getSubscriptionsSubscriptionIdUserLicenses.handler(async ({ input }) => { throw new Error('Not implemented') })
