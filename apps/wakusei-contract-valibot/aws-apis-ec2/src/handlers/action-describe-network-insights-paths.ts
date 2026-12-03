import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeNetworkInsightsPaths =
  os.getActionDescribeNetworkInsightsPaths.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeNetworkInsightsPaths =
  os.postActionDescribeNetworkInsightsPaths.handler(async ({ input }) => { throw new Error('Not implemented') })
