import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateNetworkInsightsPath = os.getActionCreateNetworkInsightsPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateNetworkInsightsPath = os.postActionCreateNetworkInsightsPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
