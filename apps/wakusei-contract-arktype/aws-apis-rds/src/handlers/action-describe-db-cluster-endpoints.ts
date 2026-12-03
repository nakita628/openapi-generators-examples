import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeDBClusterEndpoints = os.getActionDescribeDBClusterEndpoints.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeDBClusterEndpoints = os.postActionDescribeDBClusterEndpoints.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
