import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Estimate = os.getV1Estimate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1MinAmount = os.getV1MinAmount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Payment = os.getV1Payment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PaymentIdUpdateMerchantEstimate =
  os.postV1PaymentIdUpdateMerchantEstimate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1PaymentPaymentId = os.getV1PaymentPaymentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PayoutWithdrawalsIdVerify = os.postV1PayoutWithdrawalsIdVerify.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1SubPartner = os.getV1SubPartner.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SubPartnerBalanceId = os.getV1SubPartnerBalanceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SubPartnerTransferId = os.getV1SubPartnerTransferId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1SubPartnerTransfers = os.getV1SubPartnerTransfers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Subscriptions = os.getV1Subscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SubscriptionsPlans = os.getV1SubscriptionsPlans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SubscriptionsPlansPlanId = os.getV1SubscriptionsPlansPlanId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1SubscriptionsPlansPlanId = os.patchV1SubscriptionsPlansPlanId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1SubscriptionsSubId = os.getV1SubscriptionsSubId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1SubscriptionsSubId = os.deleteV1SubscriptionsSubId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
