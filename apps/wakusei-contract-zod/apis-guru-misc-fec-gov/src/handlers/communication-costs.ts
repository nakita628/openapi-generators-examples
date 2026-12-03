import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCommunicationCosts = os.getCommunicationCosts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCommunicationCostsAggregates = os.getCommunicationCostsAggregates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCommunicationCostsByCandidate = os.getCommunicationCostsByCandidate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCommunicationCostsTotalsByCandidate =
  os.getCommunicationCostsTotalsByCandidate.handler(async ({ input }) => { throw new Error('Not implemented') })
