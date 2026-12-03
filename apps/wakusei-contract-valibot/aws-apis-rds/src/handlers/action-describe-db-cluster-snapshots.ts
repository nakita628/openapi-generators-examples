import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeDBClusterSnapshots = os.getActionDescribeDBClusterSnapshots.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeDBClusterSnapshots = os.postActionDescribeDBClusterSnapshots.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
