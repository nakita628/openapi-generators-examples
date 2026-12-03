import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getObservabilityScorecardId = os.getObservabilityScorecardId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteObservabilityScorecardId = os.deleteObservabilityScorecardId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchObservabilityScorecardId = os.patchObservabilityScorecardId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getObservabilityScorecard = os.getObservabilityScorecard.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postObservabilityScorecard = os.postObservabilityScorecard.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
