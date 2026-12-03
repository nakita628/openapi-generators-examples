import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCandidates = os.getCandidates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCandidatesSearch = os.getCandidatesSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCandidatesTotals = os.getCandidatesTotals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCandidatesTotalsAggregates = os.getCandidatesTotalsAggregates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCandidatesTotalsByOffice = os.getCandidatesTotalsByOffice.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCandidatesTotalsByOfficeByParty = os.getCandidatesTotalsByOfficeByParty.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
