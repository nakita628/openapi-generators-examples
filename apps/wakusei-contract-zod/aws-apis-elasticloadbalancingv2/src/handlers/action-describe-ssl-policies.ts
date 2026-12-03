import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeSSLPolicies = os.getActionDescribeSSLPolicies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeSSLPolicies = os.postActionDescribeSSLPolicies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
