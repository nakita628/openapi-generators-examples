import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postInternationalPaymentConsents = os.postInternationalPaymentConsents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInternationalPaymentConsentsConsentId =
  os.getInternationalPaymentConsentsConsentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInternationalPaymentConsentsConsentIdFundsConfirmation =
  os.getInternationalPaymentConsentsConsentIdFundsConfirmation.handler(async ({ input }) => { throw new Error('Not implemented') })
