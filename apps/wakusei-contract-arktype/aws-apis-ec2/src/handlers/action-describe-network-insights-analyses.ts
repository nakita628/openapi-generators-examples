import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeNetworkInsightsAnalyses =
  os.getActionDescribeNetworkInsightsAnalyses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeNetworkInsightsAnalyses =
  os.postActionDescribeNetworkInsightsAnalyses.handler(async ({ input }) => { throw new Error('Not implemented') })
