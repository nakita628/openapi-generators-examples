import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postDomesticVrpConsents = os.postDomesticVrpConsents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDomesticVrpConsentsConsentId = os.getDomesticVrpConsentsConsentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putDomesticVrpConsentsConsentId = os.putDomesticVrpConsentsConsentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteDomesticVrpConsentsConsentId = os.deleteDomesticVrpConsentsConsentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchDomesticVrpConsentsConsentId = os.patchDomesticVrpConsentsConsentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDomesticVrpConsentsConsentIdFundsConfirmation =
  os.postDomesticVrpConsentsConsentIdFundsConfirmation.handler(async ({ input }) => { throw new Error('Not implemented') })
