import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetNetworkInsightsAccessScopeAnalysisFindings =
  os.getActionGetNetworkInsightsAccessScopeAnalysisFindings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetNetworkInsightsAccessScopeAnalysisFindings =
  os.postActionGetNetworkInsightsAccessScopeAnalysisFindings.handler(async ({ input }) => { throw new Error('Not implemented') })
