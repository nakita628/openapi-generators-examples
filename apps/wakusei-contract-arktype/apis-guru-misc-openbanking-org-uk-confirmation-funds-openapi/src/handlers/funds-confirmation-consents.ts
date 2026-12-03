import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postFundsConfirmationConsents = os.postFundsConfirmationConsents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFundsConfirmationConsentsConsentId =
  os.getFundsConfirmationConsentsConsentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFundsConfirmationConsentsConsentId =
  os.deleteFundsConfirmationConsentsConsentId.handler(async ({ input }) => { throw new Error('Not implemented') })
