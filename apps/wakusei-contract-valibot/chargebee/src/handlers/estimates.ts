import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postEstimatesCreateSubscriptionForItems =
  os.postEstimatesCreateSubscriptionForItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEstimatesPaymentSchedules = os.postEstimatesPaymentSchedules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postEstimatesCreateInvoiceForItems = os.postEstimatesCreateInvoiceForItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postEstimatesGiftSubscriptionForItems =
  os.postEstimatesGiftSubscriptionForItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEstimatesUpdateSubscriptionForItems =
  os.postEstimatesUpdateSubscriptionForItems.handler(async ({ input }) => { throw new Error('Not implemented') })
