import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteNetworkInsightsPath = os.getActionDeleteNetworkInsightsPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteNetworkInsightsPath = os.postActionDeleteNetworkInsightsPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
