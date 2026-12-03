import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSubscriptionsSubscriptionIdHistory =
  os.getSubscriptionsSubscriptionIdHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubscriptions = os.getSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubscriptionsSubscriptionId = os.getSubscriptionsSubscriptionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchSubscriptionsSubscriptionId = os.patchSubscriptionsSubscriptionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSubscriptionsSubscriptionIdCancel =
  os.postSubscriptionsSubscriptionIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSubscriptionsSubscriptionIdPause = os.postSubscriptionsSubscriptionIdPause.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSubscriptionsSubscriptionIdResume =
  os.postSubscriptionsSubscriptionIdResume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSubscriptionsSubscriptionIdActivate =
  os.postSubscriptionsSubscriptionIdActivate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubscriptionsSubscriptionIdUpdatePaymentMethodTransaction =
  os.getSubscriptionsSubscriptionIdUpdatePaymentMethodTransaction.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSubscriptionsSubscriptionIdPreview =
  os.patchSubscriptionsSubscriptionIdPreview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSubscriptionsSubscriptionIdCharge =
  os.postSubscriptionsSubscriptionIdCharge.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSubscriptionsSubscriptionIdChargePreview =
  os.postSubscriptionsSubscriptionIdChargePreview.handler(async ({ input }) => { throw new Error('Not implemented') })
