import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postEnvironmentalImpactEstimate = os.postEnvironmentalImpactEstimate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEnvironmentalImpactReport = os.getEnvironmentalImpactReport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
