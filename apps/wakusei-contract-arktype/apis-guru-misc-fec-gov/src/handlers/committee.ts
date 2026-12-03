import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCommitteeCommitteeId = os.getCommitteeCommitteeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCommitteeCommitteeIdCandidates = os.getCommitteeCommitteeIdCandidates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCommitteeCommitteeIdCandidatesHistory =
  os.getCommitteeCommitteeIdCandidatesHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCommitteeCommitteeIdCandidatesHistoryCycle =
  os.getCommitteeCommitteeIdCandidatesHistoryCycle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCommitteeCommitteeIdFilings = os.getCommitteeCommitteeIdFilings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCommitteeCommitteeIdHistory = os.getCommitteeCommitteeIdHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCommitteeCommitteeIdHistoryCycle = os.getCommitteeCommitteeIdHistoryCycle.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCommitteeCommitteeIdReports = os.getCommitteeCommitteeIdReports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCommitteeCommitteeIdTotals = os.getCommitteeCommitteeIdTotals.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
