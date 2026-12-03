import { initTRPC } from '@trpc/server'
import { confirmThirdPartyRouter } from './confirm-third-party'
import { declineThirdPartyRouter } from './decline-third-party'
import { payoutRouter } from './payout'
import { storeDetailRouter } from './store-detail'
import { storeDetailAndSubmitThirdPartyRouter } from './store-detail-and-submit-third-party'
import { submitThirdPartyRouter } from './submit-third-party'

const t = initTRPC.create()

export const appRouter = t.router({
  confirmThirdParty: confirmThirdPartyRouter,
  declineThirdParty: declineThirdPartyRouter,
  payout: payoutRouter,
  storeDetail: storeDetailRouter,
  storeDetailAndSubmitThirdParty: storeDetailAndSubmitThirdPartyRouter,
  submitThirdParty: submitThirdPartyRouter,
})
