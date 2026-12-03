import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getElectioneering = os.getElectioneering.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getElectioneeringAggregates = os.getElectioneeringAggregates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getElectioneeringByCandidate = os.getElectioneeringByCandidate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getElectioneeringTotalsByCandidate = os.getElectioneeringTotalsByCandidate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
