import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeDBProxyTargets = os.getActionDescribeDBProxyTargets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeDBProxyTargets = os.postActionDescribeDBProxyTargets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
