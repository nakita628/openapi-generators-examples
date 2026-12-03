import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeIpamScopes = os.getActionDescribeIpamScopes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeIpamScopes = os.postActionDescribeIpamScopes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
