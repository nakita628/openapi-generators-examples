import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNormAttorneyNormAttorneyId = os.getNormAttorneyNormAttorneyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNormAttorneyNormAttorneyIdAssociatedNormJudges =
  os.getNormAttorneyNormAttorneyIdAssociatedNormJudges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNormAttorneyNormAttorneyIdAssociatedNormLawFirms =
  os.getNormAttorneyNormAttorneyIdAssociatedNormLawFirms.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNormAttorneyNormAttorneyIdAssociatedNormParties =
  os.getNormAttorneyNormAttorneyIdAssociatedNormParties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNormAttorneyNormAttorneyIdCaseCountAnalyticsByOpposingNormAttorney =
  os.getNormAttorneyNormAttorneyIdCaseCountAnalyticsByOpposingNormAttorney.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
