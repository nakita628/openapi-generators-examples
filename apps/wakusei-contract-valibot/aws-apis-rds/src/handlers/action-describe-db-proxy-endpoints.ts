import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeDBProxyEndpoints = os.getActionDescribeDBProxyEndpoints.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeDBProxyEndpoints = os.postActionDescribeDBProxyEndpoints.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
