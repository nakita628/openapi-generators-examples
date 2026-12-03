import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeClusterSnapshots = os.getActionDescribeClusterSnapshots.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeClusterSnapshots = os.postActionDescribeClusterSnapshots.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
