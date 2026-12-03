import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAppWebhooks202609AppIdSettings = os.getAppWebhooks202609AppIdSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAppWebhooks202609AppIdSettings = os.putAppWebhooks202609AppIdSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAppWebhooks202609AppIdSettings = os.deleteAppWebhooks202609AppIdSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAppWebhooks202609AppIdSubscriptions =
  os.getAppWebhooks202609AppIdSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAppWebhooks202609AppIdSubscriptions =
  os.postAppWebhooks202609AppIdSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAppWebhooks202609AppIdSubscriptionsBatchUpdate =
  os.postAppWebhooks202609AppIdSubscriptionsBatchUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAppWebhooks202609AppIdSubscriptionsSubscriptionId =
  os.getAppWebhooks202609AppIdSubscriptionsSubscriptionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAppWebhooks202609AppIdSubscriptionsSubscriptionId =
  os.deleteAppWebhooks202609AppIdSubscriptionsSubscriptionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAppWebhooks202609AppIdSubscriptionsSubscriptionId =
  os.patchAppWebhooks202609AppIdSubscriptionsSubscriptionId.handler(async ({ input }) => { throw new Error('Not implemented') })
