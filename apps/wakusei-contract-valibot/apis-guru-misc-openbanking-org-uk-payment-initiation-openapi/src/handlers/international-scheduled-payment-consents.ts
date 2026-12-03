import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postInternationalScheduledPaymentConsents =
  os.postInternationalScheduledPaymentConsents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInternationalScheduledPaymentConsentsConsentId =
  os.getInternationalScheduledPaymentConsentsConsentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInternationalScheduledPaymentConsentsConsentIdFundsConfirmation =
  os.getInternationalScheduledPaymentConsentsConsentIdFundsConfirmation.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
