import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postFindingsSample = os.postFindingsSample.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFindingsStatistics = os.postFindingsStatistics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFindingsDescribe = os.postFindingsDescribe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFindingsFindingIdReveal = os.getFindingsFindingIdReveal.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFindingsFindingIdRevealAvailability =
  os.getFindingsFindingIdRevealAvailability.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFindings = os.postFindings.handler(async ({ input }) => { throw new Error('Not implemented') })
