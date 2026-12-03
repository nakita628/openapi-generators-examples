import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeSecurityGroupRules = os.getActionDescribeSecurityGroupRules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeSecurityGroupRules = os.postActionDescribeSecurityGroupRules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
