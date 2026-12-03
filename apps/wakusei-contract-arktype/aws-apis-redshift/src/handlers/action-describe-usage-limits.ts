import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeUsageLimits = os.getActionDescribeUsageLimits.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeUsageLimits = os.postActionDescribeUsageLimits.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
