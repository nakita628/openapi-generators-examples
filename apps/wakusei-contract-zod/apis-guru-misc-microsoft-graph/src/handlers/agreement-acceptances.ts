import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAgreementAcceptances = os.getAgreementAcceptances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAgreementAcceptances = os.postAgreementAcceptances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAgreementAcceptancesAgreementAcceptanceId =
  os.getAgreementAcceptancesAgreementAcceptanceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAgreementAcceptancesAgreementAcceptanceId =
  os.deleteAgreementAcceptancesAgreementAcceptanceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAgreementAcceptancesAgreementAcceptanceId =
  os.patchAgreementAcceptancesAgreementAcceptanceId.handler(async ({ input }) => { throw new Error('Not implemented') })
