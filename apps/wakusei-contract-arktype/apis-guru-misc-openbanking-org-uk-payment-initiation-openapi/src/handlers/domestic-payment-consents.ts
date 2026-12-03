import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postDomesticPaymentConsents = os.postDomesticPaymentConsents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDomesticPaymentConsentsConsentId = os.getDomesticPaymentConsentsConsentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDomesticPaymentConsentsConsentIdFundsConfirmation =
  os.getDomesticPaymentConsentsConsentIdFundsConfirmation.handler(async ({ input }) => { throw new Error('Not implemented') })
