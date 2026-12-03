import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postHostedPagesCheckoutOneTimeForItems =
  os.postHostedPagesCheckoutOneTimeForItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postHostedPagesExtendSubscription = os.postHostedPagesExtendSubscription.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postHostedPagesEvents = os.postHostedPagesEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postHostedPagesCheckoutGiftForItems = os.postHostedPagesCheckoutGiftForItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getHostedPages = os.getHostedPages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postHostedPagesViewVoucher = os.postHostedPagesViewVoucher.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postHostedPagesCollectNow = os.postHostedPagesCollectNow.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postHostedPagesAcceptQuote = os.postHostedPagesAcceptQuote.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postHostedPagesCheckoutNewForItems = os.postHostedPagesCheckoutNewForItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postHostedPagesClaimGift = os.postHostedPagesClaimGift.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postHostedPagesCheckoutExistingForItems =
  os.postHostedPagesCheckoutExistingForItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postHostedPagesPreCancel = os.postHostedPagesPreCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postHostedPagesHostedPageIdAcknowledge =
  os.postHostedPagesHostedPageIdAcknowledge.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postHostedPagesRetrieveAgreementPdf = os.postHostedPagesRetrieveAgreementPdf.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getHostedPagesHostedPageId = os.getHostedPagesHostedPageId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postHostedPagesManagePaymentSources = os.postHostedPagesManagePaymentSources.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
