import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getQuotesQuoteId = os.getQuotesQuoteId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuotesQuoteIdUpdateStatus = os.postQuotesQuoteIdUpdateStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postQuotesQuoteIdExtendExpiryDate = os.postQuotesQuoteIdExtendExpiryDate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postQuotesQuoteIdEditUpdateSubscriptionQuoteForItems =
  os.postQuotesQuoteIdEditUpdateSubscriptionQuoteForItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuotes = os.getQuotes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuotesQuoteIdConvert = os.postQuotesQuoteIdConvert.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuotesQuoteIdDelete = os.postQuotesQuoteIdDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuotesQuoteIdEditCreateSubscriptionQuoteForItems =
  os.postQuotesQuoteIdEditCreateSubscriptionQuoteForItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuotesUpdateSubscriptionQuoteForItems =
  os.postQuotesUpdateSubscriptionQuoteForItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuotesQuoteIdQuoteLineGroups = os.getQuotesQuoteIdQuoteLineGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postQuotesQuoteIdEditForChargeItemsAndCharges =
  os.postQuotesQuoteIdEditForChargeItemsAndCharges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuotesQuoteIdPdf = os.postQuotesQuoteIdPdf.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuotesCreateForChargeItemsAndCharges =
  os.postQuotesCreateForChargeItemsAndCharges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuotesQuoteIdQuoteEntitlements = os.getQuotesQuoteIdQuoteEntitlements.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
