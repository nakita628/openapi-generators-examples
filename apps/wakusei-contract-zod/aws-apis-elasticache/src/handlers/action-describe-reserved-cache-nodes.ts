import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeReservedCacheNodes = os.getActionDescribeReservedCacheNodes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeReservedCacheNodes = os.postActionDescribeReservedCacheNodes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
