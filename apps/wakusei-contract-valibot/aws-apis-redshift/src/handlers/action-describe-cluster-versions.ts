import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeClusterVersions = os.getActionDescribeClusterVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeClusterVersions = os.postActionDescribeClusterVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
