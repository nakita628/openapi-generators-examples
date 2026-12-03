import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEnmDbInvestigation = os.getEnmDbInvestigation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEnmDbQueryCompoundTermRepresentation =
  os.getEnmDbQueryCompoundTermRepresentation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEnmDbQuerySimilarity = os.getEnmDbQuerySimilarity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEnmDbQuerySmarts = os.getEnmDbQuerySmarts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEnmDbQueryStudy = os.getEnmDbQueryStudy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEnmDbSubstance = os.getEnmDbSubstance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEnmDbSubstanceUuid = os.getEnmDbSubstanceUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEnmDbSubstanceUuidComposition = os.getEnmDbSubstanceUuidComposition.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEnmDbSubstanceUuidStructures = os.getEnmDbSubstanceUuidStructures.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEnmDbSubstanceUuidStudy = os.getEnmDbSubstanceUuidStudy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEnmDbSubstanceUuidStudySummary = os.getEnmDbSubstanceUuidStudySummary.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
