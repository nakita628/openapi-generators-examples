import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCaseCaseId = os.getCaseCaseId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCaseCaseIdAttorneys = os.getCaseCaseIdAttorneys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCaseCaseIdDocketEntries = os.getCaseCaseIdDocketEntries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCaseCaseIdDocketEntriesPrimaryDocuments =
  os.getCaseCaseIdDocketEntriesPrimaryDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCaseCaseIdDocketEntriesSecondaryDocuments =
  os.getCaseCaseIdDocketEntriesSecondaryDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCaseCaseIdDocuments = os.getCaseCaseIdDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCaseCaseIdHearings = os.getCaseCaseIdHearings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCaseCaseIdJudges = os.getCaseCaseIdJudges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCaseCaseIdParties = os.getCaseCaseIdParties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCaseCaseIdRelatedCases = os.getCaseCaseIdRelatedCases.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
