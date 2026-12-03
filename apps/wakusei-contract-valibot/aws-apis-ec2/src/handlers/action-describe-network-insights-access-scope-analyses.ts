import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeNetworkInsightsAccessScopeAnalyses =
  os.getActionDescribeNetworkInsightsAccessScopeAnalyses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeNetworkInsightsAccessScopeAnalyses =
  os.postActionDescribeNetworkInsightsAccessScopeAnalyses.handler(async ({ input }) => { throw new Error('Not implemented') })
