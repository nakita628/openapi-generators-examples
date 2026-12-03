import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteNetworkInsightsAccessScopeAnalysis =
  os.getActionDeleteNetworkInsightsAccessScopeAnalysis.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteNetworkInsightsAccessScopeAnalysis =
  os.postActionDeleteNetworkInsightsAccessScopeAnalysis.handler(async ({ input }) => { throw new Error('Not implemented') })
