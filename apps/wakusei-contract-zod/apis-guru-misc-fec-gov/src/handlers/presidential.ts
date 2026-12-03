import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPresidentialContributionsByCandidate =
  os.getPresidentialContributionsByCandidate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPresidentialContributionsBySize = os.getPresidentialContributionsBySize.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPresidentialContributionsByState = os.getPresidentialContributionsByState.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPresidentialCoverageEndDate = os.getPresidentialCoverageEndDate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPresidentialFinancialSummary = os.getPresidentialFinancialSummary.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
