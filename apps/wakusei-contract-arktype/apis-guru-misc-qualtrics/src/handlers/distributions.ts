import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDistributions = os.getDistributions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDistributions = os.postDistributions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDistributionsDistributionIdLinks = os.getDistributionsDistributionIdLinks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
