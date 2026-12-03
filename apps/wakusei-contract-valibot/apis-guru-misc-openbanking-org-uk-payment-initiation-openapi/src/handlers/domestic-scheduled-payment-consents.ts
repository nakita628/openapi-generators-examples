import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postDomesticScheduledPaymentConsents = os.postDomesticScheduledPaymentConsents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDomesticScheduledPaymentConsentsConsentId =
  os.getDomesticScheduledPaymentConsentsConsentId.handler(async ({ input }) => { throw new Error('Not implemented') })
