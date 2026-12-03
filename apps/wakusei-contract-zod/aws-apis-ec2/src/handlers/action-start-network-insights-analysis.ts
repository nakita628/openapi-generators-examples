import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionStartNetworkInsightsAnalysis =
  os.getActionStartNetworkInsightsAnalysis.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionStartNetworkInsightsAnalysis =
  os.postActionStartNetworkInsightsAnalysis.handler(async ({ input }) => { throw new Error('Not implemented') })
