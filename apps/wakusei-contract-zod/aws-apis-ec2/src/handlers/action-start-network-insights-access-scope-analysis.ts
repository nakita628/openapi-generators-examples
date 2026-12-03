import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionStartNetworkInsightsAccessScopeAnalysis =
  os.getActionStartNetworkInsightsAccessScopeAnalysis.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionStartNetworkInsightsAccessScopeAnalysis =
  os.postActionStartNetworkInsightsAccessScopeAnalysis.handler(async ({ input }) => { throw new Error('Not implemented') })
