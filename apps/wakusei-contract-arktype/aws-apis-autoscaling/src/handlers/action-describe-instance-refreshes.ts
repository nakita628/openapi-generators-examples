import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeInstanceRefreshes = os.getActionDescribeInstanceRefreshes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeInstanceRefreshes = os.postActionDescribeInstanceRefreshes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
