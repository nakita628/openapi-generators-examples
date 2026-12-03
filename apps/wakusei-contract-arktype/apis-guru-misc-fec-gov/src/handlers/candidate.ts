import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCandidateCandidateId = os.getCandidateCandidateId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCandidateCandidateIdCommittees = os.getCandidateCandidateIdCommittees.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCandidateCandidateIdCommitteesHistory =
  os.getCandidateCandidateIdCommitteesHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCandidateCandidateIdCommitteesHistoryCycle =
  os.getCandidateCandidateIdCommitteesHistoryCycle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCandidateCandidateIdFilings = os.getCandidateCandidateIdFilings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCandidateCandidateIdHistory = os.getCandidateCandidateIdHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCandidateCandidateIdHistoryCycle = os.getCandidateCandidateIdHistoryCycle.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCandidateCandidateIdTotals = os.getCandidateCandidateIdTotals.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
